export async function handlePathBody({ path: path2, body }) {
  let response = await fetch(`/api/hosted-users/connection-trust${path2}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),
    value = await response.json().catch(() => ({}));
  return {
    ok: response.ok,
    status: response.status,
    json: value,
  };
}
