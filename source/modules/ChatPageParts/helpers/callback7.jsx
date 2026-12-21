import { map2 } from "../../ChatPage.jsx";
export let callback7 = ({ feedURL, fetchFeed }) => {
  if (!map2.has(feedURL)) {
    let value = fetchFeed(feedURL).catch((error) => {
      map2.get(feedURL) === value && map2.delete(feedURL);
      throw error;
    });
    map2.set(feedURL, value);
  }
  return map2.get(feedURL);
};
