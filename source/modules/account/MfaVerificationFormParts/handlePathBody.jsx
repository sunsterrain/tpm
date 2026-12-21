export async function handlePathBody({
  path,
  body,
  method = "POST"
}) {
  try {
    let a = await fetch(`/api/hosted-users/mfa${path}`, {
        method,
        headers: body ? {
          "Content-Type": "application/json"
        } : void 0,
        body: body ? JSON.stringify(body) : void 0,
        credentials: "include"
      }),
      l = await a.json().catch(() => ({})),
      i = Number(a.headers.get("Retry-After"));
    return l && i > 0 && (l.retryAfterSeconds = i), {
      ok: a.ok,
      status: a.status,
      json: l
    };
  } catch (error) {
    return console.error(error), {
      ok: !1,
      status: 0,
      json: {
        error: "network_error"
      }
    };
  }
}
