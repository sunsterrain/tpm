import { changelogLabelMessages, changelogLabelClasses } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function WorkspaceChangelogUpdateLinkView({ update }) {
  let { i18n } = useLingui(),
    [value] = update.tags,
    [value2] = update.tagLabels,
    value3 = changelogLabelMessages[value]
      ? i18n._(changelogLabelMessages[value])
      : value2,
    date = new Date(update.publishedAt),
    matches = date.getFullYear() === new Date().getFullYear(),
    value4 = i18n.date(date, {
      month: "short",
      day: "numeric",
      year: matches ? void 0 : "numeric",
    });
  return (
    <a
      data-element-id="workspace-changelog-update-link"
      href={update.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl px-2.5 py-2 transition-colors hover:bg-slate-900/5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 dark:hover:bg-white/10"
    >
      <Stack layout="row" align="start" justify="between" gap="3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          {update.title}
        </h3>
        {update.publishedAt ? (
          <time
            dateTime={date.toISOString()}
            className="shrink-0 text-[11px] font-medium leading-5 text-slate-500 dark:text-slate-400"
          >
            {value4}
          </time>
        ) : null}
      </Stack>
      {value || update.summary ? (
        <Text
          as="p"
          tone="soft"
          scale="xs"
          layout="row"
          className="mt-0.5 gap-1.5 leading-[18px]"
        >
          {value ? (
            <span
              className={joinClassNames(
                changelogLabelClasses[value] ||
                  "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300",
                "shrink-0 rounded-full px-1.5 text-[10px] font-medium leading-4",
              )}
            >
              {value3}
            </span>
          ) : null}
          <Text as="span" truncate>
            {update.summary}
          </Text>
        </Text>
      ) : null}
    </a>
  );
}
