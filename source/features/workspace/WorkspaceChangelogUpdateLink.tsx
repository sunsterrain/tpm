import { changelogLabelMessages } from "./changelogLabelMessages.ts";
import { changelogLabelClasses } from "./changelogLabelClasses.ts";
import { useLingui } from "@lingui/react";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function WorkspaceChangelogUpdateLinkFrame(props: TextProps) {
  return (
    <Anchor
      outline="blue"
      block
      rounded="xl"
      px="2.5"
      py="2"
      transition="colors"
      group
      className="hover:bg-slate-900/5 dark:hover:bg-white/10"
      {...props}
    />
  );
}

function ChangelogUpdateTitle(props: ComponentProps<"h3">) {
  return (
    <h3
      className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400"
      {...props}
    />
  );
}

function ChangelogUpdateDate(props: ComponentProps<"time">) {
  return (
    <time
      className="shrink-0 text-[11px] font-medium leading-5 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}

function ChangelogUpdateSummary(props: TextProps) {
  return (
    <Paragraph
      mt="0.5"
      layout="row"
      gap="1.5"
      scale="xs"
      className="leading-[18px]"
      tone="soft"
      {...props}
    />
  );
}

function ChangelogUpdateTag(props: TextProps) {
  return <Text weight="medium" noShrink rounded="full" px="1.5" scale="tiny" {...props} />;
}

export function WorkspaceChangelogUpdateLink({ update }: { update: any }) {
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
          <ChangelogUpdateDate dateTime={date.toISOString()}>{dateLabel}</ChangelogUpdateDate>
        ) : null}
      </SplitRow>
      {tag || update.summary ? (
        <ChangelogUpdateSummary>
          {tag ? (
            <ChangelogUpdateTag
              leading="4"
              className={
                changelogLabelClasses[tag] ||
                "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300"
              }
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
