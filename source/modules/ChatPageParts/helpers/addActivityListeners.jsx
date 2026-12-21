export function addActivityListeners(value) {
  removeActivityListeners(value);
  window.addEventListener("load", value, true);
  window.addEventListener("mousemove", value, true);
  window.addEventListener("mousedown", value, true);
  window.addEventListener("keydown", value, true);
  window.addEventListener("touchstart", value, true);
  window.addEventListener("click", value, true);
  window.addEventListener("scroll", value, true);
}
export function removeActivityListeners(value) {
  window.removeEventListener("load", value, true);
  window.removeEventListener("mousemove", value, true);
  window.removeEventListener("mousedown", value, true);
  window.removeEventListener("keydown", value, true);
  window.removeEventListener("touchstart", value, true);
  window.removeEventListener("click", value, true);
  window.removeEventListener("scroll", value, true);
}
