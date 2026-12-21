import { callback6 } from "./helper.jsx";
import { text6 } from "../../ChatPage.jsx";
import { callback7 } from "./callback7.jsx";
export let callback8 = async () => ({
  ...(await callback7({
    feedURL: text6,
    fetchFeed: callback6,
  })),
  isFallback: false,
});
