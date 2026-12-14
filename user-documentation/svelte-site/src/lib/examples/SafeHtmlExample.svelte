<script lang="ts">
  let rawHtml = $state(
    `<p>Safe <strong>bold</strong> and <mark>highlighted</mark> text.</p>
<p><a href="https://getbootstrap.com" target="_blank">External link</a> | <a href="javascript:alert('xss')">Blocked JS link</a></p>
<script>alert('xss')<\/script>
<img src="x" onerror="alert('xss')" />`,
  );
</script>

<div>
  <div class="mb-3">
    <label for="safe-html-input" class="form-label small fw-semibold">
      Untrusted HTML Input
    </label>
    <textarea
      id="safe-html-input"
      class="form-control font-monospace small"
      rows="4"
      bind:value={rawHtml}
    ></textarea>
  </div>

  <div class="card">
    <div class="card-header small fw-semibold">Sanitized Output</div>
    <div class="card-body">
      <BeSafeHtml content={rawHtml} />
    </div>
  </div>
</div>
