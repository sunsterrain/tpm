import { FEED_LOCALE_ALIASES } from "../data/options3.jsx";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.jsx";
import { CHANGELOG_URL, helper } from "./helper.jsx";
import { loadChangelogFeed } from "./callback8.jsx";
import { fetchFeedOnce } from "./callback7.jsx";
export let fetchChangelogFeed = async ({ locale } = {}) => {
  let options3Entry,
    value =
      ((options3Entry = FEED_LOCALE_ALIASES[locale] || locale),
      SiteLocaleAndPathUtilities.PREFIXED_SITE_LOCALES.includes(options3Entry)
        ? options3Entry
        : null);
  if (!value) return loadChangelogFeed();
  try {
    return {
      ...(await fetchFeedOnce({
        feedURL: `${CHANGELOG_URL}feed.${value}.json`,
        fetchFeed: helper,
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
