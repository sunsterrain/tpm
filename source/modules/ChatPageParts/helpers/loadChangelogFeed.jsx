import { fetchChangelogFeed } from "./changelogFeed.jsx";
import { CHANGELOG_FEED_URL } from "../../ChatPage.jsx";
import { fetchFeedOnce } from "./fetchFeedOnce.jsx";
const loadChangelogFeed = async () => ({
  ...(await fetchFeedOnce({
    feedURL: CHANGELOG_FEED_URL,
    fetchFeed: fetchChangelogFeed,
  })),
  isFallback: false,
});
export { loadChangelogFeed };
