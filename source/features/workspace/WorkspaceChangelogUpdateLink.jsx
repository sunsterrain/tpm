import { changelogLabelMessages } from "./changelogLabelMessages.js";
import { changelogLabelClasses } from "./changelogLabelClasses.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui } from "@lingui/react";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import {
  ChangelogUpdateDate,
  ChangelogUpdateSummary,
  ChangelogUpdateTag,
  ChangelogUpdateTitle,
  WorkspaceChangelogUpdateLinkFrame,
} from "./WorkspaceChangelogUpdateLinkElements.jsx";

export function WorkspaceChangelogUpdateLink({ update }) {
  const { i18n } = useLingui();
  const [tag] = update.tags;
  const [tagLabel] = update.tagLabels;
  const translatedTag = changelogLabelMessages[tag]
    ? i18n._(changelogLabelMessages[tag])
    : tagLabel;
  const date = new Date(update.publishedAt);
  const isCurrentYear = date.getFullYear() === new Date().getFullYear();
  const dateLabel = i18n.date(date, {
    month: "short",
    day: "numeric",
    year: isCurrentYear ? undefined : "numeric",
  });
  return (
    <WorkspaceChangelogUpdateLinkFrame
      data-element-id="workspace-changelog-update-link"
      href={update.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SplitRow align="start" gap="3">
        <ChangelogUpdateTitle>{update.title}</ChangelogUpdateTitle>
        {update.publishedAt ? (
          <ChangelogUpdateDate dateTime={date.toISOString()}>
            {dateLabel}
          </ChangelogUpdateDate>
        ) : null}
      </SplitRow>
      {tag || update.summary ? (
        <ChangelogUpdateSummary>
          {tag ? (
            <ChangelogUpdateTag
              className={joinClassNames(
                "leading-4",
                changelogLabelClasses[tag] ||
                  "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300",
              )}
            >
              {translatedTag}
            </ChangelogUpdateTag>
          ) : null}
          <Text truncate>{update.summary}</Text>
        </ChangelogUpdateSummary>
      ) : null}
    </WorkspaceChangelogUpdateLinkFrame>
  );
}
