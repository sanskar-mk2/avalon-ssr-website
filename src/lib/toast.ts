export type ToastKind = "success" | "error" | "warning" | "info";

const ICONS: Record<ToastKind, string> = {
  success: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  error: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
  warning:
    "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  info: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

const SVG_NS = "http://www.w3.org/2000/svg";

/** Renders a daisyUI alert for 3 seconds. Text is set via textContent (never HTML). */
export function showToast(kind: ToastKind, message: string) {
  const host = document.getElementById("toast");
  if (!host) return;

  const alert = document.createElement("div");
  alert.setAttribute("role", "alert");
  alert.className = `alert alert-${kind} w-full pointer-events-auto`;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "h-6 w-6 shrink-0 stroke-current");
  svg.setAttribute("fill", "none");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  path.setAttribute("stroke-width", "2");
  path.setAttribute("d", ICONS[kind]);
  svg.append(path);

  const text = document.createElement("span");
  text.textContent = message;

  alert.append(svg, text);
  host.replaceChildren(alert);
  setTimeout(() => alert.remove(), 3000);
}
