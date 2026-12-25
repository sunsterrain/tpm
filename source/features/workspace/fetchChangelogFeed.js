import { FEED_LOCALE_ALIASES } from "./changelogConstants.js";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.js";
import { CHANGELOG_URL, loadChangelogUpdates } from "./changelogFeed.js";
import { loadChangelogFeed } from "./loadChangelogFeed.js";
import { fetchFeedOnce } from "./fetchFeedOnce.js";

export const fetchChangelogFeed = async ({ locale } = {}) => {
  const feedLocaleAlias = FEED_LOCALE_ALIASES[locale] || locale;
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
