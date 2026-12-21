import { changelogLabelMessages, changelogLabelClasses } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
export function WorkspaceChangelogUpdateLinkView({ update }) {
  let { i18n } = useLingui(),
    [s] = update.tags,
    [a] = update.tagLabels,
    n = changelogLabelMessages[s] ? i18n._(changelogLabelMessages[s]) : a,
    date = new Date(update.publishedAt),
    r = date.getFullYear() === new Date().getFullYear(),
    l = i18n.date(date, {
      month: "short",
      day: "numeric",
      year: r ? void 0 : "numeric",
    });
  return (
    <a
      data-element-id="workspace-changelog-update-link"
      href={update.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl px-2.5 py-2 transition-colors hover:bg-slate-900/5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 dark:hover:bg-white/10"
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
            {l}
          </time>
        ) : null}
      </div>
      {s || update.summary ? (
        <p className="mt-0.5 flex items-center gap-1.5 text-xs leading-[18px] text-slate-500 dark:text-slate-400">
          {s ? (
            <span
              className={joinClassNames(
                changelogLabelClasses[s] ||
                  "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300",
                "shrink-0 rounded-full px-1.5 text-[10px] font-medium leading-4",
              )}
            >
              {n}
            </span>
          ) : null}
          <span className="truncate">{update.summary}</span>
        </p>
      ) : null}
    </a>
  );
}
