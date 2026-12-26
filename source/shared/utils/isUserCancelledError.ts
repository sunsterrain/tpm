export function isUserCancelledError(error: { name?: string } | null | undefined) {
  return error?.name === "NotAllowedError" || error?.name === "AbortError";
}
