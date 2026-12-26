import type { Agent } from "../../shared/types";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";
import { useMemo } from "react";
import {
  filterAgentsBySearch,
  UNCATEGORIZED_CATEGORY,
  AGENT_CATEGORY_ORDER,
} from "./BuiltInAgentRegistry.ts";
import { i18n as CoreI18n } from "@lingui/core";

/** Searches, filters and sorts the agents, and lists the categories they use. */
export function useAgentFilter({
  searchQuery,
  userCharacters,
  systemCharacters,
}: {
  searchQuery: any;
  userCharacters: Agent[];
  systemCharacters: Agent[];
}) {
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
        .reduce<any[]>((accumulator, item) => {
          if (Array.isArray(item.categories)) {
            item.categories.forEach((category: any) => {
              if (!accumulator.includes(category)) {
                accumulator.push(category);
              }
            });
          }
          return accumulator;
        }, [])
        .filter(Boolean)
        .sort((left: any, right: any) => left.localeCompare(right)),
    [userCharacters, systemCharacters],
  );
  const filteredAgents = useMemo(
    () =>
      matchingAgents
        .reduce(
          (accumulator: any, item: any) => {
            (item.categories?.length ? item.categories : [UNCATEGORIZED_CATEGORY]).forEach(
              (category: any) => {
                let categoryGroup = accumulator.find((group: any) => group.id === category);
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
        .map((item: any) => {
          const uniqueAgents = item.data.filter(
            (candidate: any, index: number, list: any) =>
              index ===
              list.findIndex(
                (agent: Agent) => agent.id === candidate.id || agent.sourceID === candidate.id,
              ),
          );
          return {
            ...item,
            data: uniqueAgents,
          };
        })
        .filter((item: any) => item.data.length > 0)
        .sort((left: any, right: any) => {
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
