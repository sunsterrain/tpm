const GITHUB_REPO_PATH_REGEX = /^\/[^/]+\/[^/]+(?:\/(?:tree|blob)\/[^/]+(?:\/[^/]+)*)?\/?$/;

export const parseGithubSkillUrl = (url: string) => {
  if (!url || url.length > 2000) return null;
  try {
    const parsedURL = new URL(url);
    const isPlainGithubURL =
      parsedURL.protocol === "https:" &&
      parsedURL.hostname === "github.com" &&
      !parsedURL.username &&
      !parsedURL.password &&
      !parsedURL.port;
    const isRepositoryURL = GITHUB_REPO_PATH_REGEX.test(parsedURL.pathname);
    if (!isPlainGithubURL || !isRepositoryURL) return null;
    return `${parsedURL.origin}${parsedURL.pathname}`;
  } catch {
    return null;
  }
};
