import { fetchChangelogFeed } from "./changelogFeed.ts";
import { CHANGELOG_FEED_URL } from "./changelogFeed.ts";
import { fetchFeedOnce } from "./fetchFeedOnce.ts";

export const loadChangelogFeed = async () => ({
  ...(await fetchFeedOnce({
    feedURL: CHANGELOG_FEED_URL,
    fetchFeed: fetchChangelogFeed,
  })),
  isFallback: false,
});
