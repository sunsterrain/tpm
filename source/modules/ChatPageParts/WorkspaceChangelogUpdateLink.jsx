import { changelogLabelMessages, changelogLabelClasses } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
export function WorkspaceChangelogUpdateLink({ update }) {
  const { i18n } = useLingui();
  const [tag] = update.tags;
  const [tagLabel] = update.tagLabels;
  const translatedTag = changelogLabelMessages[tag]
    ? i18n._(changelogLabelMessages[tag])
    : tagLabel;
  const date = new Date(update.publishedAt);
  const matches = date.getFullYear() === new Date().getFullYear();
  const dateLabel = i18n.date(date, {
    month: "short",
    day: "numeric",
    year: matches ? undefined : "numeric",
  });
  return (
    <Anchor
      data-element-id="workspace-changelog-update-link"
      href={update.url}
      target="_blank"
      rel="noopener noreferrer"
      outline="blue"
      block
      rounded="xl"
      px="2.5"
      py="2"
      transition="colors"
      group
      className="hover:bg-slate-900/5 dark:hover:bg-white/10"
    >
      <SplitRow align="start" gap="3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          {update.title}
        </h3>
        {update.publishedAt ? (
          <time
            dateTime={date.toISOString()}
            className="shrink-0 text-[11px] font-medium leading-5 text-slate-500 dark:text-slate-400"
          >
            {dateLabel}
          </time>
        ) : null}
      </SplitRow>
      {tag || update.summary ? (
        <Paragraph
          mt="0.5"
          layout="row"
          gap="1.5"
          scale="xs"
          className="leading-[18px]"
          tone="soft"
        >
          {tag ? (
            <Text
              weight="medium"
              noShrink
              rounded="full"
              px="1.5"
              scale="tiny"
              className={joinClassNames(
                "leading-4",
                changelogLabelClasses[tag] ||
                  "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300",
              )}
            >
              {translatedTag}
            </Text>
          ) : null}
          <Text truncate>{update.summary}</Text>
        </Paragraph>
      ) : null}
    </Anchor>
  );
}
