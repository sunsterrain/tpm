async function checkEndpointReachability(url) {
  if (!url)
    return {
      clientCanReach: false,
      serverCanReach: false,
      isCORSBlocked: false,
    };
  let clientCanReach = false;
  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        test: true,
      }),
    });
    clientCanReach = true;
  } catch (error) {
    clientCanReach = false;
  }
  if (clientCanReach)
    return {
      clientCanReach: true,
      serverCanReach: true,
      isCORSBlocked: false,
    };
  let serverCanReach = false;
  try {
    const response = await fetch("/api/check-cors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        endpoint: url,
      }),
    });
    if (response.ok) {
      const json = await response.json();
      serverCanReach = json.reachable === true;
    }
  } catch (error) {
    console.error("Server CORS check failed:", error);
    serverCanReach = false;
  }
  const isCORSBlocked = serverCanReach && !clientCanReach;
  return {
    clientCanReach,
    serverCanReach,
    isCORSBlocked,
  };
}
export { checkEndpointReachability };
