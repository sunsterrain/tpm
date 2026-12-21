export function isUserCancelledError(value) {
  return value?.name === "NotAllowedError" || value?.name === "AbortError";
}
