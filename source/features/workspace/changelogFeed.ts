export const CHANGELOG_URL = "https://feedback.typingmind.com/changelog/";
export const CHANGELOG_FEED_URL = `${CHANGELOG_URL}feed.json`;
const safeChangelogUrl = (url: string) => {
  try {
    const parsedURL = new URL(url);
    if (
      parsedURL.origin === "https://feedback.typingmind.com" &&
      parsedURL.pathname.startsWith("/changelog/")
    )
      return parsedURL.href;
  } catch {}
  return CHANGELOG_URL;
};

const keepStrings = (tags: string[]) =>
  Array.isArray(tags) ? tags.filter((tag) => typeof tag == "string") : [];

export const fetchChangelogFeed = async (url: string) => {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw Error("Could not load changelog");
  const json = await response.json();
  if (!Array.isArray(json.items)) throw Error("Invalid changelog feed");
  const feedItems = json.items
    .filter((item: any) => typeof item?.title == "string" && item.title.trim())
    .map((item: any) => {
      const tags = keepStrings(item.tags).slice(0, 2);
      const tagLabels = keepStrings(item._typingmind?.tag_labels).slice(0, 2);
      const hasLabelPerTag = tagLabels.length === tags.length;
      return {
        id: item.id || item.url || item.title,
        title: item.title,
        summary: typeof item.summary == "string" ? item.summary : "",
        url: safeChangelogUrl(item.url),
        publishedAt: Date.parse(item.date_published) || 0,
        tags,
        tagLabels: hasLabelPerTag ? tagLabels : tags,
      };
    })
    .sort((left: any, right: any) => right.publishedAt - left.publishedAt);
  return {
    homeURL: safeChangelogUrl(json.home_page_url),
    updates: feedItems,
  };
};

export const loadChangelogUpdates = async (url: string) => {
  const changelogFeed = await fetchChangelogFeed(url);
  if (!changelogFeed.updates.length) throw Error("Empty changelog feed");
  return changelogFeed;
};
