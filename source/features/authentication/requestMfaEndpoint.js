export async function requestMfaEndpoint({ path, body, method = "POST" }) {
  try {
    const response = await fetch(`/api/hosted-users/mfa${path}`, {
      method,
      headers: body
        ? {
            "Content-Type": "application/json",
          }
        : undefined,
      body: body ? JSON.stringify(body) : undefined,
      credentials: "include",
    });
    const responseData = await response.json().catch(() => ({}));
    const NumberResult = Number(response.headers.get("Retry-After"));
    if (responseData && NumberResult > 0) {
      responseData.retryAfterSeconds = NumberResult;
    }
    return {
      ok: response.ok,
      status: response.status,
      json: responseData,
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
