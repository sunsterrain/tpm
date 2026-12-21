import { changelogLabelMessages, changelogLabelClasses } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { WorkspaceChangelogUpdateLink } from "../components/links/WorkspaceChangelogUpdateLink.jsx";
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
    <WorkspaceChangelogUpdateLink
      href={update.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="flex items-start justify-between gap-3">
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
      </div>
      {value || update.summary ? (
        <p className="mt-0.5 flex items-center gap-1.5 text-xs leading-[18px] text-slate-500 dark:text-slate-400">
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
          <span className="truncate">{update.summary}</span>
        </p>
      ) : null}
    </WorkspaceChangelogUpdateLink>
  );
}
