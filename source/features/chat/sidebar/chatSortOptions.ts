import {
  SORT_RECENT_FIRST,
  SORT_OLDEST_FIRST,
  SORT_TITLE_A_Z,
  SORT_TITLE_Z_A,
} from "./sortChatsBySelectedOption.ts";

export const chatSortOptions = [
  {
    id: SORT_RECENT_FIRST,
    name: {
      id: "Recent chats first",
    },
  },
  {
    id: SORT_OLDEST_FIRST,
    name: {
      id: "Oldest chats first",
    },
  },
  {
    id: SORT_TITLE_A_Z,
    name: {
      id: "Title A to Z",
    },
  },
  {
    id: SORT_TITLE_Z_A,
    name: {
      id: "Title Z to A",
    },
  },
];
