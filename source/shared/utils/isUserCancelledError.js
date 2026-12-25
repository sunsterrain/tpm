export function isUserCancelledError(error) {
  return error?.name === "NotAllowedError" || error?.name === "AbortError";
}
