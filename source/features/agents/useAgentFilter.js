import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import { useMemo } from "react";
import {
  filterAgentsBySearch,
  UNCATEGORIZED_CATEGORY,
  AGENT_CATEGORY_ORDER,
} from "./BuiltInAgentRegistry.js";
import { i18n as CoreI18n } from "@lingui/core";

/** Searches, filters and sorts the agents, and lists the categories they use. */
export function useAgentFilter({ searchQuery, userCharacters, systemCharacters }) {
  const debouncedValue = useDebouncedValue(searchQuery, 300);
  const allAgents = useMemo(
    () => [...(userCharacters || []), ...(systemCharacters || [])],
    [userCharacters, systemCharacters],
  );
  const matchingAgents = useMemo(
    () => filterAgentsBySearch(allAgents, debouncedValue),
    [debouncedValue, allAgents],
  );
  const userCategories = useMemo(
    () =>
      [...(userCharacters || []), ...(systemCharacters || [])]
        .reduce((accumulator, item) => {
          if (Array.isArray(item.categories)) {
            item.categories.forEach((category) => {
              if (!accumulator.includes(category)) {
                accumulator.push(category);
              }
            });
          }
          return accumulator;
        }, [])
        .filter(Boolean)
        .sort((left, right) => left.localeCompare(right)),
    [userCharacters, systemCharacters],
  );
  const filteredAgents = useMemo(
    () =>
      matchingAgents
        .reduce(
          (accumulator, item) => {
            (item.categories?.length ? item.categories : [UNCATEGORIZED_CATEGORY]).forEach(
              (category) => {
                let categoryGroup = accumulator.find((group) => group.id === category);
                if (!categoryGroup) {
                  categoryGroup = {
                    id: category,
                    title: category,
                    data: [],
                  };
                  accumulator.push(categoryGroup);
                }
                categoryGroup.data.push(item);
              },
            );
            return accumulator;
          },
          [
            {
              id: UNCATEGORIZED_CATEGORY,
              title: CoreI18n._({
                id: "b2vAoQ" /* Uncategorized */,
              }),
              data: [],
            },
          ],
        )
        .map((item) => {
          const uniqueAgents = item.data.filter(
            (candidate, index, list) =>
              index ===
              list.findIndex(
                (agent) => agent.id === candidate.id || agent.sourceID === candidate.id,
              ),
          );
          return {
            ...item,
            data: uniqueAgents,
          };
        })
        .filter((item) => item.data.length > 0)
        .sort((left, right) => {
          if (left.id === UNCATEGORIZED_CATEGORY) return -1;
          if (right.id === UNCATEGORIZED_CATEGORY) return 1;
          const index = AGENT_CATEGORY_ORDER.indexOf(left.id);
          const rightIndex = AGENT_CATEGORY_ORDER.indexOf(right.id);
          if (index === -1 && rightIndex === -1) {
            return left.title.localeCompare(right.title);
          }
          if (index === -1) return -1;
          if (rightIndex === -1) return 1;
          return index - rightIndex;
        }),
    [matchingAgents],
  );
  return { debouncedValue, allAgents, userCategories, filteredAgents };
}
