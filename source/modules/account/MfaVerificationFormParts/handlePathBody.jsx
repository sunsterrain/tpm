export async function handlePathBody({ path, body, method = "POST" }) {
  try {
    let response = await fetch(`/api/hosted-users/mfa${path}`, {
        method,
        headers: body
          ? {
              "Content-Type": "application/json",
            }
          : undefined,
        body: body ? JSON.stringify(body) : undefined,
        credentials: "include",
      }),
      value = await response.json().catch(() => ({})),
      NumberResult = Number(response.headers.get("Retry-After"));
    value && NumberResult > 0 && (value.retryAfterSeconds = NumberResult);
    return {
      ok: response.ok,
      status: response.status,
      json: value,
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      status: 0,
      json: {
        error: "network_error",
      },
    };
  }
}
