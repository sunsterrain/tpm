export const FIND_IN_PAGE_PATTERN = /^Find "(.*)" in (\S+)$/s;
export const OPEN_ACTION_PATTERN = /^Open (\S+)$/;
export const READ_PAGE_PATTERN = /^Read page (\S+)$/;
export const SEARCH_ACTION_PATTERN = /^Search "(.*)"$/s;
export const formatFindInPageLabel = ({ pattern, url }) =>
  `Find "${pattern}" in ${url}`;

export const formatOpenLabel = (url) => `Open ${url}`;
export const formatReadPageLabel = (url) => `Read page ${url}`;
export const formatSearchLabel = (query) => `Search "${query}"`;
