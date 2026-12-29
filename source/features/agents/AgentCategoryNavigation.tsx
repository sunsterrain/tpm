import type { Agent } from "../../shared/types";
import { Root, Viewport } from "@radix-ui/react-scroll-area";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.tsx";

import {
  AgentsCategoryNavItem,
  CategoryNavigation,
  CategoryScrollThumb,
  CategoryScrollbar,
} from "./StaticCategoryNavigationElements.tsx";

interface AgentCategoryNavigationProps {
  agentCategories: Agent[];
  selectedCategory: string;
  onSelect: (selectedCategory: string) => void;
}

/** The list of agent categories next to the cards. */
export function AgentCategoryNavigation({
  agentCategories,
  selectedCategory,
  onSelect,
}: AgentCategoryNavigationProps) {
  return (
    <CategoryNavigation>
      <Root className="h-full w-full -ms-3 ps-1" type="hover">
        <Viewport className="h-full w-full">
          <Column gap="0.5" minHeight="600px" pb="6" data-element-id="static-category-navigation">
            {agentCategories.map((category) => (
              <AgentsCategoryNavItem
                data-element-id="agents-category-nav-item"
                data-element-key={category.id}
                onClick={() => onSelect(category.id)}
                maxWidth="180px"
                selected={selectedCategory === category.id}
                aria-current={selectedCategory === category.id || undefined}
                key={category.id}
              >
                <Trans
                  id="J_hVSQ"
                  /* {0} */ values={{
                    0: category.title,
                  }}
                />
              </AgentsCategoryNavItem>
            ))}
          </Column>
        </Viewport>
        <CategoryScrollbar orientation="vertical">
          <CategoryScrollThumb />
        </CategoryScrollbar>
      </Root>
    </CategoryNavigation>
  );
}
