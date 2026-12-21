export let CHANGELOG_URL = "https://feedback.typingmind.com/changelog/";
let callback4 = (url) => {
  try {
    let uRL = new URL(url);
    if (
      "https://feedback.typingmind.com" === uRL.origin &&
      uRL.pathname.startsWith("/changelog/")
    )
      return uRL.href;
  } catch {}
  return CHANGELOG_URL;
};
let callback5 = (value) =>
  Array.isArray(value) ? value.filter((item) => "string" == typeof item) : [];
export let callback6 = async (url) => {
  let response = await fetch(url, {
    signal: AbortSignal.timeout(15e3),
  });
  if (!response.ok) throw Error("Could not load changelog");
  let data = await response.json();
  if (!Array.isArray(data.items)) throw Error("Invalid changelog feed");
  let sorted = data.items
    .filter((item) => "string" == typeof item?.title && item.title.trim())
    .map((item) => {
      let sliced = callback5(item.tags).slice(0, 2),
        sliced2 = callback5(item._typingmind?.tag_labels).slice(0, 2),
        matches = sliced2.length === sliced.length;
      return {
        id: item.id || item.url || item.title,
        title: item.title,
        summary: "string" == typeof item.summary ? item.summary : "",
        url: callback4(item.url),
        publishedAt: Date.parse(item.date_published) || 0,
        tags: sliced,
        tagLabels: matches ? sliced2 : sliced,
      };
    })
    .sort((left, right) => right.publishedAt - left.publishedAt);
  return {
    homeURL: callback4(data.home_page_url),
    updates: sorted,
  };
};
export let helper = async (url) => {
  let callback6Result = await callback6(url);
  if (!callback6Result.updates.length) throw Error("Empty changelog feed");
  return callback6Result;
};
