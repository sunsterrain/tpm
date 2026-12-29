import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ReactNode } from "react";
import { ScrollAreaScrollbar, ScrollAreaThumb, Root, Viewport } from "@radix-ui/react-scroll-area";
import type { Agent } from "../../shared/types";
import { Trans } from "@lingui/react";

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
    <nav className="h-5/6 fixed ms-6 w-48 lg:block hidden">
      <Root className="h-full w-full -ms-3 ps-1" type="hover">
        <Viewport className="h-full w-full">
          <div
            className="flex flex-col gap-0.5 min-h-[600px] pb-6"
            data-element-id="static-category-navigation"
          >
            {agentCategories.map((category) => (
              <AgentsCategoryNavItem
                data-element-id="agents-category-nav-item"
                data-element-key={category.id}
                onClick={() => onSelect(category.id)}
                className="max-w-[180px]"
                selected={selectedCategory === category.id}
                aria-current={selectedCategory === category.id || undefined}
                key={category.id}
              >
                <Trans
                  id="{0}"
                  values={{
                    0: category.title,
                  }}
                />
              </AgentsCategoryNavItem>
            ))}
          </div>
        </Viewport>
        <CategoryScrollbar orientation="vertical">
          <CategoryScrollThumb />
        </CategoryScrollbar>
      </Root>
    </nav>
  );
}

function AgentsCategoryNavItem({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "px-2 py-2 rounded-md font-medium w-full transition-all text-sm text-start cursor-default truncate focus-visible:outline-blue-500 dark:hover:bg-gray-600/70",
        selected ? "bg-blue-100 dark:bg-gray-600/70" : "hover:bg-gray-200",
        props.className,
      )}
    />
  );
}

function CategoryScrollbar(props: {
  orientation?: "vertical" | "horizontal";
  children?: ReactNode;
}) {
  return (
    <ScrollAreaScrollbar
      className="flex select-none p-0.5 transition-colors ease-out dark:hover:bg-gray-800 hover:bg-gray-50 data-[orientation=vertical]:w-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2"
      {...props}
    />
  );
}

function CategoryScrollThumb(props: {}) {
  return (
    <ScrollAreaThumb
      className="flex-1 bg-gray-300 dark:bg-gray-600 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px]"
      {...props}
    />
  );
}
