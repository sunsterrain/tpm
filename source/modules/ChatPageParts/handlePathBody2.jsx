export async function handlePathBody2({ path: path2, body }) {
  try {
    let s = await fetch(`/api/hosted-users/passkey-login${path2}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        credentials: "include",
      }),
      a = await s.json().catch(() => ({}));
    return {
      ok: s.ok,
      json: a,
    };
  } catch (error) {
    console.error(error);
    return {
      ok: !1,
      json: {},
    };
  }
}
