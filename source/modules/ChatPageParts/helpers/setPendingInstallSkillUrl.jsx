export const PENDING_INSTALL_SKILL_URL_KEY = "TM_pendingInstallSkillGithubUrl";
export const setPendingInstallSkillUrl = (githubSkillUrl) => {
  try {
    if (githubSkillUrl) {
      window.sessionStorage.setItem(
        PENDING_INSTALL_SKILL_URL_KEY,
        githubSkillUrl,
      );
    } else {
      window.sessionStorage.removeItem(PENDING_INSTALL_SKILL_URL_KEY);
    }
  } catch {
    return;
  }
};
