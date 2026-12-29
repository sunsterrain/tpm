const pendingFeeds = new Map<any, any>();

export const fetchFeedOnce = ({
  feedURL,
  fetchFeed,
}: {
  feedURL: string;
  fetchFeed: (url: string) => Promise<{ homeURL: string; updates: any; }>;
}) => {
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
