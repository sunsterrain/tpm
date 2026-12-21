const FIND_IN_PAGE_PATTERN = /^Find "(.*)" in (\S+)$/s;
const OPEN_ACTION_PATTERN = /^Open (\S+)$/;
const READ_PAGE_PATTERN = /^Read page (\S+)$/;
const SEARCH_ACTION_PATTERN = /^Search "(.*)"$/s;
const formatFindInPageLabel = ({ pattern, url }) =>
  `Find "${pattern}" in ${url}`;
const formatOpenLabel = (value) => `Open ${value}`;
const formatReadPageLabel = (value) => `Read page ${value}`;
const formatSearchLabel = (value) => `Search "${value}"`;
export {
  SEARCH_ACTION_PATTERN,
  FIND_IN_PAGE_PATTERN,
  OPEN_ACTION_PATTERN,
  READ_PAGE_PATTERN,
  formatSearchLabel,
  formatReadPageLabel,
  formatOpenLabel,
  formatFindInPageLabel,
};
