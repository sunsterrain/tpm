import { FEED_LOCALE_ALIASES } from "../data/FEED_LOCALE_ALIASES.jsx";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.jsx";
import { CHANGELOG_URL, loadChangelogUpdates } from "./changelogFeed.jsx";
import { loadChangelogFeed } from "./loadChangelogFeed.jsx";
import { fetchFeedOnce } from "./fetchFeedOnce.jsx";
export const fetchChangelogFeed = async ({ locale } = {}) => {
  const options3Entry = FEED_LOCALE_ALIASES[locale] || locale;
  const options3Entry2 =
    SiteLocaleAndPathUtilities.PREFIXED_SITE_LOCALES.includes(options3Entry)
      ? options3Entry
      : null;
  if (!options3Entry2) return loadChangelogFeed();
  try {
    return {
      ...(await fetchFeedOnce({
        feedURL: `${CHANGELOG_URL}feed.${options3Entry2}.json`,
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
