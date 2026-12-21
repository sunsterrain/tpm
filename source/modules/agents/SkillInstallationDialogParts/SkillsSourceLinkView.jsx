import * as React from "react";
import "../SkillInstallationDialog.jsx";
import { GitHubIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
export function SkillsSourceLinkView({ sourceURL, className = "" }) {
  let a = React.useMemo(() => {
    let t;
    if (
      !sourceURL ||
      !((e) => {
        try {
          let protocol = new URL(e).protocol;
          return "http:" === protocol || "https:" === protocol;
        } catch (error) {
          return false;
        }
      })(sourceURL)
    )
      return null;
    let s = (t = String(sourceURL || "").match(
      /^https?:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?(?:\/|$)/i,
    ))
      ? {
          user: t[1],
          repo: t[2],
        }
      : null;
    if (s)
      return {
        kind: "github",
        ...s,
      };
    try {
      return {
        kind: "other",
        hostname: new URL(sourceURL).hostname,
      };
    } catch (error) {
      return null;
    }
  }, [sourceURL]);
  if (!sourceURL || !a) return null;
  let r =
    "inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline truncate " +
    className;
  return a?.kind === "github" ? (
    <a
      data-element-id="skills-source-link"
      href={sourceURL}
      target="_blank"
      rel="noopener noreferrer"
      title={sourceURL}
      className={r}
    >
      <GitHubIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="truncate">
        {a.user}/{a.repo}
      </span>
    </a>
  ) : (
    <a
      data-element-id="skills-source-link"
      href={sourceURL}
      target="_blank"
      rel="noopener noreferrer"
      title={sourceURL}
      className={r}
    >
      <span className="truncate">{a?.hostname || sourceURL}</span>
    </a>
  );
}
