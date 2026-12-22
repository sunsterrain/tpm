import { pendingFeeds } from "../../ChatPage.jsx";
let fetchFeedOnce = ({ feedURL, fetchFeed }) => {
  if (!pendingFeeds.has(feedURL)) {
    let value = fetchFeed(feedURL).catch((error) => {
      pendingFeeds.get(feedURL) === value && pendingFeeds.delete(feedURL);
      throw error;
    });
    pendingFeeds.set(feedURL, value);
  }
  return pendingFeeds.get(feedURL);
};
export { fetchFeedOnce };
