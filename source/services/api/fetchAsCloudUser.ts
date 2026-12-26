import Cookies from "js-cookie";

/**
 * Sends a JSON request to the TypingMind cloud with the signed-in user's token.
 * `body` is a plain value and is only sent when given.
 */
export function fetchAsCloudUser(
  url: string,
  { body, headers, ...options }: Omit<RequestInit, "body"> & { body?: unknown } = {},
) {
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
      ...headers,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
