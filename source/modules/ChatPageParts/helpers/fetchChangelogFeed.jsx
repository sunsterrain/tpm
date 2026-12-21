import { options3 } from "../data/options3.jsx";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.jsx";
import { CHANGELOG_URL, helper } from "./helper.jsx";
import { callback8 } from "./callback8.jsx";
import { callback7 } from "./callback7.jsx";
export let fetchChangelogFeed = async ({ locale } = {}) => {
  let options3Entry,
    value =
      ((options3Entry = options3[locale] || locale),
      SiteLocaleAndPathUtilities.PREFIXED_SITE_LOCALES.includes(options3Entry)
        ? options3Entry
        : null);
  if (!value) return callback8();
  try {
    return {
      ...(await callback7({
        feedURL: `${CHANGELOG_URL}feed.${value}.json`,
        fetchFeed: helper,
      })),
      isFallback: false,
    };
  } catch {
    return {
      ...(await callback8()),
      isFallback: true,
    };
  }
};
