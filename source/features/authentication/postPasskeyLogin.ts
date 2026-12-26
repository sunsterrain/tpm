export async function postPasskeyLogin({ path, body }: { path: string; body: any }) {
  try {
    const response = await fetch(`/api/hosted-users/passkey-login${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      credentials: "include",
    });
    const responseData = await response.json().catch(() => ({}));
    return {
      ok: response.ok,
      json: responseData,
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      json: {},
    };
  }
}
