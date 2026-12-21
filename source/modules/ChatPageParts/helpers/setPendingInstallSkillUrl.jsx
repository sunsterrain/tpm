export let PENDING_INSTALL_SKILL_URL_KEY = "TM_pendingInstallSkillGithubUrl";
export let setPendingInstallSkillUrl = (value) => {
  try {
    value
      ? window.sessionStorage.setItem(PENDING_INSTALL_SKILL_URL_KEY, value)
      : window.sessionStorage.removeItem(PENDING_INSTALL_SKILL_URL_KEY);
  } catch {
    return;
  }
};
