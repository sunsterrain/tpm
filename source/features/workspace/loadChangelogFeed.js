import { fetchChangelogFeed } from "./changelogFeed.js";
import { CHANGELOG_FEED_URL } from "../chat/ChatPage.jsx";
import { fetchFeedOnce } from "./fetchFeedOnce.js";

export const loadChangelogFeed = async () => ({
  ...(await fetchFeedOnce({
    feedURL: CHANGELOG_FEED_URL,
    fetchFeed: fetchChangelogFeed,
  })),
  isFallback: false,
});
