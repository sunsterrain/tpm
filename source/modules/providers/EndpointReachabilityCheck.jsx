async function checkEndpointReachability(url) {
  if (!url)
    return {
      clientCanReach: false,
      serverCanReach: false,
      isCORSBlocked: false,
    };
  let flag = false;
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
    flag = true;
  } catch (error) {
    flag = false;
  }
  if (flag)
    return {
      clientCanReach: true,
      serverCanReach: true,
      isCORSBlocked: false,
    };
  let flag2 = false;
  try {
    let response = await fetch("/api/check-cors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        endpoint: url,
      }),
    });
    if (response.ok) {
      let data = await response.json();
      flag2 = data.reachable === true;
    }
  } catch (error) {
    console.error("Server CORS check failed:", error);
    flag2 = false;
  }
  let isMissing = flag2 && !flag;
  return {
    clientCanReach: flag,
    serverCanReach: flag2,
    isCORSBlocked: isMissing,
  };
}
export { checkEndpointReachability };
