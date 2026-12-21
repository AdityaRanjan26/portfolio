/** Tiny window-event bus so islands can talk without a global context provider. */
export type ToastDetail = { message: string; tone?: "ok" | "info" };

export const emit = {
  palette: (open = true) =>
    window.dispatchEvent(new CustomEvent("ar:palette", { detail: { open } })),
  toast: (detail: ToastDetail) => window.dispatchEvent(new CustomEvent("ar:toast", { detail })),
};
