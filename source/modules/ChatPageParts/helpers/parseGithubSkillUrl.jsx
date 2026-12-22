let cb = /^\/[^/]+\/[^/]+(?:\/(?:tree|blob)\/[^/]+(?:\/[^/]+)*)?\/?$/;
export let parseGithubSkillUrl = (url) => {
  if (!url || url.length > 2e3) return null;
  try {
    let uRL = new URL(url),
      matches =
        uRL.protocol === "https:" &&
        uRL.hostname === "github.com" &&
        !uRL.username &&
        !uRL.password &&
        !uRL.port,
      matches2 = cb.test(uRL.pathname);
    if (!matches || !matches2) return null;
    return `${uRL.origin}${uRL.pathname}`;
  } catch {
    return null;
  }
};
