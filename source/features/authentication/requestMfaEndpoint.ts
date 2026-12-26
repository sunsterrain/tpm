export async function requestMfaEndpoint({
  path,
  body,
  method = "POST",
}: {
  path: string;
  body?: any;
  method?: string;
}) {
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
    const retryAfterSeconds = Number(response.headers.get("Retry-After"));
    if (responseData && retryAfterSeconds > 0) {
      responseData.retryAfterSeconds = retryAfterSeconds;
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
