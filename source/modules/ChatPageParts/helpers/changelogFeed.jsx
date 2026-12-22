export const CHANGELOG_URL = "https://feedback.typingmind.com/changelog/";
const safeChangelogUrl = (url) => {
  try {
    const uRL = new URL(url);
    if (
      uRL.origin === "https://feedback.typingmind.com" &&
      uRL.pathname.startsWith("/changelog/")
    )
      return uRL.href;
  } catch {}
  return CHANGELOG_URL;
};
const keepStrings = (tags) =>
  Array.isArray(tags) ? tags.filter((tag) => typeof tag == "string") : [];
const fetchChangelogFeed = async (url) => {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15e3),
  });
  if (!response.ok) throw Error("Could not load changelog");
  const data = await response.json();
  if (!Array.isArray(data.items)) throw Error("Invalid changelog feed");
  const sorted = data.items
    .filter((item) => typeof item?.title == "string" && item.title.trim())
    .map((item) => {
      const sliced = keepStrings(item.tags).slice(0, 2);
      const sliced2 = keepStrings(item._typingmind?.tag_labels).slice(0, 2);
      const matches = sliced2.length === sliced.length;
      return {
        id: item.id || item.url || item.title,
        title: item.title,
        summary: typeof item.summary == "string" ? item.summary : "",
        url: safeChangelogUrl(item.url),
        publishedAt: Date.parse(item.date_published) || 0,
        tags: sliced,
        tagLabels: matches ? sliced2 : sliced,
      };
    })
    .sort((left, right) => right.publishedAt - left.publishedAt);
  return {
    homeURL: safeChangelogUrl(data.home_page_url),
    updates: sorted,
  };
};
export { fetchChangelogFeed };
export const loadChangelogUpdates = async (url) => {
  const callback6Result = await fetchChangelogFeed(url);
  if (!callback6Result.updates.length) throw Error("Empty changelog feed");
  return callback6Result;
};
