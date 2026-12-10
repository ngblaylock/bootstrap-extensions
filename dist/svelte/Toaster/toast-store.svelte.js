const DEFAULT_DELAY_MS = 5000;
const DEFAULT_VARIANT = "info";
let fallbackCounter = 0;
function createId() {
    if (typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    fallbackCounter += 1;
    return `bse-toast-${Date.now()}-${fallbackCounter}`;
}
const items = $state([]);
function add(input, options = {}) {
    const normalized = typeof input === "string"
        ? { message: input, ...options }
        : { ...options, ...input };
    const id = createId();
    items.push({
        id,
        colorVariant: normalized.colorVariant ?? DEFAULT_VARIANT,
        message: normalized.message,
        title: normalized.title,
        delay: normalized.delay ?? DEFAULT_DELAY_MS,
        doAutohide: normalized.doAutohide ?? true,
        isDismissible: normalized.isDismissible ?? true,
    });
    return id;
}
function dismiss(id) {
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
        items.splice(index, 1);
    }
}
function clear() {
    items.splice(0, items.length);
}
export const toaster$ = {
    get toasts() {
        return items;
    },
    add,
    success: (message, options) => add(message, { ...options, colorVariant: "success" }),
    warning: (message, options) => add(message, { ...options, colorVariant: "warning" }),
    danger: (message, options) => add(message, { ...options, colorVariant: "danger" }),
    info: (message, options) => add(message, { ...options, colorVariant: "info" }),
    dismiss,
    clear,
};
