#!/usr/bin/env bash
set -euo pipefail

# Load nvm and switch to Node 24 if available
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$NVM_DIR/nvm.sh"
  nvm use 24 >/dev/null 2>&1 || true
fi

echo "==> Checking git branch and working tree..."
BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$BRANCH" != "main" ]; then
  echo "Error: Must be on 'main' branch to deploy (currently on '$BRANCH')."
  exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "Error: Working tree is not clean. Commit or stash changes first."
  exit 1
fi

git fetch origin main --quiet
LOCAL_SHA=$(git rev-parse HEAD)
REMOTE_SHA=$(git rev-parse origin/main)
if [ "$LOCAL_SHA" != "$REMOTE_SHA" ]; then
  echo "Error: Local 'main' ($LOCAL_SHA) is not in sync with 'origin/main' ($REMOTE_SHA)."
  exit 1
fi

echo "==> Checking GitHub and npm authentication..."
gh auth status >/dev/null
if ! NPM_USER=$(npm whoami 2>/dev/null); then
  echo "Not authenticated to npm. Running 'npm login'..."
  npm login
  NPM_USER=$(npm whoami)
fi
echo "Authenticated to npm as: $NPM_USER"

echo "==> Checking LICENSE year and package versions..."
CURRENT_YEAR=$(date +%Y)
if ! grep -q "Copyright (c) $CURRENT_YEAR" LICENSE; then
  echo "Error: LICENSE copyright year does not include $CURRENT_YEAR."
  exit 1
fi

VERSION=$(node -p "require('./package.json').version")
LOCK_VERSION=$(node -p "require('./package-lock.json').version")
SVELTE_LOCK_VERSION=$(node -p "require('./user-documentation/svelte-site/package-lock.json').packages['../..'].version")

if [ "$VERSION" != "$LOCK_VERSION" ] || [ "$VERSION" != "$SVELTE_LOCK_VERSION" ]; then
  echo "Error: Version mismatch!"
  echo "  package.json:                         $VERSION"
  echo "  package-lock.json:                    $LOCK_VERSION"
  echo "  user-documentation/svelte-site lock:  $SVELTE_LOCK_VERSION"
  exit 1
fi

read -r -p "Is this version correct? (y/n): $VERSION " CONFIRM
if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
  echo "Deploy aborted."
  exit 1
fi

TAG="v$VERSION"
if git rev-parse "$TAG" >/dev/null 2>&1 || git ls-remote --tags origin "$TAG" | grep -q "$TAG"; then
  echo "Note: Tag '$TAG' already exists."
fi

echo "==> Running full build, type checks, and tests..."
npm run build
npm run check
npm test

if [ -n "$(git status --porcelain dist types)" ]; then
  echo "Error: Build produced uncommitted changes in dist/ or types/. Commit them before deploying."
  git status --short dist types
  exit 1
fi

echo "==> Verifying npm tarball contents..."
npm pack --dry-run

echo "==> Publishing @ngblaylock/bootstrap-extensions@$VERSION to npm..."
npm publish --access public

if gh release view "$TAG" >/dev/null 2>&1; then
  echo "==> GitHub Release '$TAG' already exists."
else
  echo "==> Creating GitHub Release '$TAG'..."
  gh release create "$TAG" --title "$TAG" --generate-notes
fi

echo ""
echo "Deploy complete!"
echo "  Vanilla Docs:   https://ngblaylock.github.io/bootstrap-extensions/"
echo "  Svelte 5 Docs:  https://ngblaylock.github.io/bootstrap-extensions/svelte/"
echo "  npm:            https://www.npmjs.com/package/@ngblaylock/bootstrap-extensions"
echo "  jsDelivr:       https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@$VERSION/"
echo "  GitHub Release: https://github.com/ngblaylock/bootstrap-extensions/releases/tag/$TAG"
