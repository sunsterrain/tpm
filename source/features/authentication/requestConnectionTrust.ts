export async function requestConnectionTrust({ path, body }: { path: string; body: { code: string; } | {} }) {
  const response = await fetch(`/api/hosted-users/connection-trust${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const responseData = await response.json().catch(() => ({}));
  return {
    ok: response.ok,
    status: response.status,
    json: responseData,
  };
}
