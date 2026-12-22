import { fetchChangelogFeed } from "./helper.jsx";
import { CHANGELOG_FEED_URL } from "../../ChatPage.jsx";
import { fetchFeedOnce } from "./callback7.jsx";
let loadChangelogFeed = async () => ({
  ...(await fetchFeedOnce({
    feedURL: CHANGELOG_FEED_URL,
    fetchFeed: fetchChangelogFeed,
  })),
  isFallback: false,
});
export { loadChangelogFeed };
