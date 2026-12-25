import { pendingFeeds } from "../chat/ChatPage.jsx";

export const fetchFeedOnce = ({ feedURL, fetchFeed }) => {
  if (!pendingFeeds.has(feedURL)) {
    const feed = fetchFeed(feedURL).catch((error) => {
      if (pendingFeeds.get(feedURL) === feed) {
        pendingFeeds.delete(feedURL);
      }
      throw error;
    });
    pendingFeeds.set(feedURL, feed);
  }
  return pendingFeeds.get(feedURL);
};
