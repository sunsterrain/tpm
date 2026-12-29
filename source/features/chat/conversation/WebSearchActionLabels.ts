export const FIND_IN_PAGE_PATTERN = /^Find "(.*)" in (\S+)$/s;
export const OPEN_ACTION_PATTERN = /^Open (\S+)$/;
export const READ_PAGE_PATTERN = /^Read page (\S+)$/;
export const SEARCH_ACTION_PATTERN = /^Search "(.*)"$/s;
export const formatFindInPageLabel = ({ pattern, url }: { pattern: any; url: string }) =>
  `Find "${pattern}" in ${url}`;

export const formatOpenLabel = (url: string) => `Open ${url}`;
export const formatReadPageLabel = (url: string) => `Read page ${url}`;
export const formatSearchLabel = (query: string) => `Search "${query}"`;
