import { FEED_LOCALE_ALIASES } from "./changelogConstants.ts";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.ts";
import { CHANGELOG_URL, loadChangelogUpdates } from "./changelogFeed.ts";
import { loadChangelogFeed } from "./loadChangelogFeed.ts";
import { fetchFeedOnce } from "./fetchFeedOnce.ts";

export const fetchChangelogFeed = async ({ locale }: { locale?: string } = {}) => {
  const feedLocaleAlias = FEED_LOCALE_ALIASES[locale!] || locale;
  const feedLocale = SiteLocaleAndPathUtilities.PREFIXED_SITE_LOCALES.includes(feedLocaleAlias)
    ? feedLocaleAlias
    : null;
  if (!feedLocale) return loadChangelogFeed();
  try {
    return {
      ...(await fetchFeedOnce({
        feedURL: `${CHANGELOG_URL}feed.${feedLocale}.json`,
        fetchFeed: loadChangelogUpdates,
      })),
      isFallback: false,
    };
  } catch {
    return {
      ...(await loadChangelogFeed()),
      isFallback: true,
    };
  }
};
