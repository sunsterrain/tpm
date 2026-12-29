import { useMemo } from "react";
import { GitHubIcon } from "../../shared/icons/libraryIcons.ts";
import { Text } from "../../shared/ui/Text.tsx";

function isWebURL(url: string) {
  try {
    const protocol = new URL(url).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch (error) {
    return false;
  }
}

export function SkillsSourceLink({
  sourceURL,
  className = "",
}: {
  sourceURL: string;
  className?: string;
}) {
  const githubRepo: any = useMemo(() => {
    if (!sourceURL || !isWebURL(sourceURL)) return null;
    const match = String(sourceURL || "").match(
      /^https?:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?(?:\/|$)/i,
    );
    const repository = match
      ? {
          user: match[1],
          repo: match[2],
        }
      : null;
    if (repository)
      return {
        kind: "github",
        ...repository,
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
  if (!sourceURL || !githubRepo) return null;
  const linkClassName =
    "inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline truncate " +
    className;
  return githubRepo?.kind === "github" ? (
    <a
      data-element-id="skills-source-link"
      href={sourceURL}
      target="_blank"
      rel="noopener noreferrer"
      title={sourceURL}
      className={linkClassName}
    >
      <GitHubIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <Text truncate>
        {githubRepo.user}/{githubRepo.repo}
      </Text>
    </a>
  ) : (
    <a
      data-element-id="skills-source-link"
      href={sourceURL}
      target="_blank"
      rel="noopener noreferrer"
      title={sourceURL}
      className={linkClassName}
    >
      <Text truncate>{githubRepo?.hostname || sourceURL}</Text>
    </a>
  );
}
