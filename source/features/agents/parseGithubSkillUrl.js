const GITHUB_REPO_PATH_REGEX = /^\/[^/]+\/[^/]+(?:\/(?:tree|blob)\/[^/]+(?:\/[^/]+)*)?\/?$/;

export const parseGithubSkillUrl = (url) => {
  if (!url || url.length > 2e3) return null;
  try {
    const uRL = new URL(url);
    const isPlainGithubURL =
      uRL.protocol === "https:" &&
      uRL.hostname === "github.com" &&
      !uRL.username &&
      !uRL.password &&
      !uRL.port;
    const isRepositoryURL = GITHUB_REPO_PATH_REGEX.test(uRL.pathname);
    if (!isPlainGithubURL || !isRepositoryURL) return null;
    return `${uRL.origin}${uRL.pathname}`;
  } catch {
    return null;
  }
};
