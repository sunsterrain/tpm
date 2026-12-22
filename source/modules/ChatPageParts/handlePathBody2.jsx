async function postPasskeyLogin({ path: path2, body }) {
  try {
    let response = await fetch(`/api/hosted-users/passkey-login${path2}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        credentials: "include",
      }),
      value = await response.json().catch(() => ({}));
    return {
      ok: response.ok,
      json: value,
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      json: {},
    };
  }
}
export { postPasskeyLogin };
