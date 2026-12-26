import {
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
} from "../../shared/constants/ApplicationConstants.js";

/** Prompts whose text, description or title contains the search text. */
export const filterPrompts = (items, text) =>
  text === ""
    ? items
    : items.filter(
        (item) =>
          item.prompt?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      );

/** Favorites first, then by title, creation date or last use. */
export const sortPrompts = (prompts, sortBy) =>
  [...(prompts || [])].sort((left, right) => {
    if (left.favoritedAt && !right.favoritedAt) return -1;
    if (!left.favoritedAt && right.favoritedAt) return 1;
    if (sortBy === "title") return left.title.localeCompare(right.title);
    if (sortBy === "createdAt") return new Date(right.createdAt) - new Date(left.createdAt);
    if (sortBy === "lastUsedAt") return new Date(right.lastUsedAt) - new Date(left.lastUsedAt);
    return 0;
  });

/** How many variables, mentioned agents and queued messages a prompt holds. */
export const countPromptParts = (promptText) => ({
  numVars: (promptText.match(TEMPLATE_VARIABLE_REGEX) || []).length,
  numAgents: (promptText.match(MENTION_REGEX) || []).length,
  numQueue: (promptText.match(HORIZONTAL_RULE_SPLIT_REGEX) || []).length,
});
