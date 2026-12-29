import type { Prompt } from "../../shared/types";
import {
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
} from "../../shared/constants/ApplicationConstants.ts";

/** Prompts whose text, description or title contains the search text. */
export const filterPrompts = (items: Prompt[], text: string) =>
  text === ""
    ? items
    : items.filter(
        (item) =>
          item.prompt?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      );

/** Favorites first, then by title, creation date or last use. */
export const sortPrompts = (prompts: Prompt[], sortBy: string | number | string[]) =>
  [...(prompts || [])].sort((left, right) => {
    if (left.favoritedAt && !right.favoritedAt) return -1;
    if (!left.favoritedAt && right.favoritedAt) return 1;
    if (sortBy === "title") return left.title.localeCompare(right.title);
    if (sortBy === "createdAt")
      return Number(new Date(right.createdAt)) - Number(new Date(left.createdAt));
    if (sortBy === "lastUsedAt")
      return Number(new Date(right.lastUsedAt)) - Number(new Date(left.lastUsedAt));
    return 0;
  });

/** How many variables, mentioned agents and queued messages a prompt holds. */
export const countPromptParts = (promptText: any) => ({
  numVars: (promptText.match(TEMPLATE_VARIABLE_REGEX) || []).length,
  numAgents: (promptText.match(MENTION_REGEX) || []).length,
  numQueue: (promptText.match(HORIZONTAL_RULE_SPLIT_REGEX) || []).length,
});
