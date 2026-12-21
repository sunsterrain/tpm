let EndpointReachabilityCheckApi;
async function t(e) {
  if (!e) return {
    clientCanReach: false,
    serverCanReach: false,
    isCORSBlocked: false
  };
  let t = false;
  try {
    await fetch(e, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        test: true
      })
    }), t = true;
  } catch (error) {
    t = false;
  }
  if (t) return {
    clientCanReach: true,
    serverCanReach: true,
    isCORSBlocked: false
  };
  let n = false;
  try {
    let t = await fetch("/api/check-cors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        endpoint: e
      })
    });
    if (t.ok) {
      let e = await t.json();
      n = true === e.reachable;
    }
  } catch (error) {
    console.error("Server CORS check failed:", error), n = false;
  }
  let r = n && !t;
  return {
    clientCanReach: t,
    serverCanReach: n,
    isCORSBlocked: r
  };
}
EndpointReachabilityCheckApi = {
  f: t
};
export { EndpointReachabilityCheckApi };
