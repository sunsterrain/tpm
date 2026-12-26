const pendingFeeds = new Map<any, any>();

export const fetchFeedOnce = ({
  feedURL,
  fetchFeed,
}: {
  feedURL: any;
  fetchFeed: (...args: any[]) => any;
}) => {
  if (!pendingFeeds.has(feedURL)) {
    const feed = fetchFeed(feedURL).catch((error: any) => {
      if (pendingFeeds.get(feedURL) === feed) {
        pendingFeeds.delete(feedURL);
      }
      throw error;
    });
    pendingFeeds.set(feedURL, feed);
  }
  return pendingFeeds.get(feedURL);
};
