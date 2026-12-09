const DEFAULT_DELAY_MS = 5000;
let fallbackCounter = 0;
function createId() {
    if (typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    fallbackCounter += 1;
    return `bse-toast-${Date.now()}-${fallbackCounter}`;
}
export const toasts$ = $state([]);
function addToast(variant, message, options = {}) {
    const id = createId();
    toasts$.push({
        id,
        variant,
        message,
        title: options.title,
        delay: options.delay ?? DEFAULT_DELAY_MS,
        doAutohide: options.doAutohide ?? true,
        isDismissible: options.isDismissible ?? true,
    });
    return id;
}
function dismiss(id) {
    const index = toasts$.findIndex((item) => item.id === id);
    if (index !== -1) {
        toasts$.splice(index, 1);
    }
}
function clear() {
    toasts$.splice(0, toasts$.length);
}
export const toast$ = {
    show: addToast,
    success: (message, options) => addToast("success", message, options),
    warning: (message, options) => addToast("warning", message, options),
    danger: (message, options) => addToast("danger", message, options),
    info: (message, options) => addToast("info", message, options),
    dismiss,
    clear,
};
