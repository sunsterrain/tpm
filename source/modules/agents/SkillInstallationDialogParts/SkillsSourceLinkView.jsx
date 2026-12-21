import * as React from "react";
import "../SkillInstallationDialog.jsx";
import { GitHubIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function SkillsSourceLinkView({ sourceURL, className = "" }) {
  let value = React.useMemo(() => {
    let value2;
    if (
      !sourceURL ||
      !((url) => {
        try {
          let protocol = new URL(url).protocol;
          return "http:" === protocol || "https:" === protocol;
        } catch (error) {
          return false;
        }
      })(sourceURL)
    )
      return null;
    let options = (value2 = String(sourceURL || "").match(
      /^https?:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?(?:\/|$)/i,
    ))
      ? {
          user: value2[1],
          repo: value2[2],
        }
      : null;
    if (options)
      return {
        kind: "github",
        ...options,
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
  if (!sourceURL || !value) return null;
  let text =
    "inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline truncate " +
    className;
  return value?.kind === "github" ? (
    <a
      data-element-id="skills-source-link"
      href={sourceURL}
      target="_blank"
      rel="noopener noreferrer"
      title={sourceURL}
      className={text}
    >
      <GitHubIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <Text as="span" truncate>
        {value.user}/{value.repo}
      </Text>
    </a>
  ) : (
    <a
      data-element-id="skills-source-link"
      href={sourceURL}
      target="_blank"
      rel="noopener noreferrer"
      title={sourceURL}
      className={text}
    >
      <Text as="span" truncate>
        {value?.hostname || sourceURL}
      </Text>
    </a>
  );
}
