import { Root, Viewport } from "@radix-ui/react-scroll-area";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

import {
  AgentsCategoryNavItem,
  CategoryNavigation,
  CategoryScrollThumb,
  CategoryScrollbar,
} from "./StaticCategoryNavigationElements.jsx";

/** The list of agent categories next to the cards. */
export function AgentCategoryNavigation({ agentCategories, selectedCategory, onSelect }) {
  return (
    <CategoryNavigation>
      <Root className="h-full w-full -ms-3 ps-1" type="hover">
        <Viewport className="h-full w-full">
          <Column
            gap="0.5"
            className="min-h-[600px]"
            pb="6"
            data-element-id="static-category-navigation"
          >
            {agentCategories.map((category) => (
              <AgentsCategoryNavItem
                data-element-id="agents-category-nav-item"
                data-element-key={category.id}
                onClick={() => onSelect(category.id)}
                className={joinClassNames(
                  "max-w-[180px] dark:hover:bg-gray-600/70",
                  selectedCategory === category.id
                    ? "bg-blue-100 dark:bg-gray-600/70"
                    : "hover:bg-gray-200",
                )}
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
