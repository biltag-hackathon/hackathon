// Native lifecycle is supplied by the application root. Web checks browser state on each tick.
let foreground = true;
export function setForeground(active: boolean) {
  foreground = active;
}
export function canPoll() {
  return (
    foreground &&
    (typeof document === "undefined" || !document.hidden) &&
    (typeof navigator === "undefined" || navigator.onLine !== false)
  );
}
export function poll(callback: () => void, ms: number) {
  return setInterval(() => {
    if (canPoll()) callback();
  }, ms);
}
