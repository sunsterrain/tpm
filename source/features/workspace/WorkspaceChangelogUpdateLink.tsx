import { changelogLabelMessages } from "./changelogLabelMessages.ts";
import { changelogLabelClasses } from "./changelogLabelClasses.ts";
import { useLingui } from "@lingui/react";

import type { ComponentProps } from "react";

function WorkspaceChangelogUpdateLinkFrame(props: ComponentProps<"a">) {
  return (
    <a
      className="focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 block rounded-xl px-2.5 py-2 transition-colors group hover:bg-slate-900/5 dark:hover:bg-white/10"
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
      <div className="flex justify-between items-start gap-3">
        <ChangelogUpdateTitle>{update.title}</ChangelogUpdateTitle>
        {update.publishedAt ? (
          <time
            className="shrink-0 text-[11px] font-medium leading-5 text-slate-500 dark:text-slate-400"
            dateTime={date.toISOString()}
          >
            {dateLabel}
          </time>
        ) : null}
      </div>
      {tag || update.summary ? (
        <p className="mt-0.5 flex items-center gap-1.5 text-xs leading-[18px] text-slate-500 dark:text-slate-400">
          {tag ? (
            <span
              className={`font-medium shrink-0 rounded-full px-1.5 text-[10px] leading-4 ${
                changelogLabelClasses[tag] ||
                "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300"
              }`}
            >
              {translatedTag}
            </span>
          ) : null}
          <span className="truncate">{update.summary}</span>
        </p>
      ) : null}
    </WorkspaceChangelogUpdateLinkFrame>
  );
}
