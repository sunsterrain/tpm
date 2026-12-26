import { INSTALL_SKILL_PARAM } from "../../agents/INSTALL_SKILL_PARAM.ts";
import { parseGithubSkillUrl } from "../../agents/parseGithubSkillUrl.ts";
import {
  PENDING_INSTALL_SKILL_URL_KEY,
  setPendingInstallSkillUrl,
} from "../../agents/setPendingInstallSkillUrl.ts";

/** Read the skill link the app was opened with (or remembered before signing in) and clear it. */
export function takeSkillUrlToInstall() {
  const currentUrl = new URL(window.location.href);
  if (!currentUrl.searchParams.has(INSTALL_SKILL_PARAM)) {
    const pendingSkillURL = readPendingSkillUrl();
    setPendingInstallSkillUrl(null);
    return pendingSkillURL;
  }
  const githubSkillUrl = parseGithubSkillUrl(currentUrl.searchParams.get(INSTALL_SKILL_PARAM)!);
  currentUrl.searchParams.delete(INSTALL_SKILL_PARAM);
  window.history.replaceState(window.history.state, document.title, currentUrl);
  setPendingInstallSkillUrl(null);
  return githubSkillUrl;
}

function readPendingSkillUrl() {
  try {
    return parseGithubSkillUrl(window.sessionStorage.getItem(PENDING_INSTALL_SKILL_URL_KEY)!);
  } catch {
    return null;
  }
}
