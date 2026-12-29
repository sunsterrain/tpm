import { type ComponentProps, useMemo, useState } from "react";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { BookIcon } from "../../shared/icons/BookIcon.tsx";
import { MemoryDetailDialog } from "./MemoryDetailDialog.tsx";
import { getMemoryTitleAndDescription } from "./memoryCommandRuntimeHelpers.ts";
import { Popover } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import { ItemsPopoverCard } from "../../shared/ui/menus/ItemsPopoverCard.tsx";
import { PopoverEmptyNote } from "../../shared/ui/text/PopoverEmptyNote.tsx";
import { PopoverItemButton } from "../../shared/ui/buttons/PopoverItemButton.tsx";

function MemoriesText(props: ComponentProps<"p">) {
  return (
    <p
      className="flex items-center gap-1 px-2 pt-1 text-xs font-medium tracking-tight text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}

export function AgentMemoriesPopover({
  memories = [],
  showCount = false,
}: {
  memories?: any[];
  showCount?: boolean;
}) {
  const [memory, setMemory] = useState<any>(null);
  const items = useMemo(
    () =>
      memories.map((memory) => ({
        memory,
        metadata: getMemoryTitleAndDescription(memory),
      })),
    [memories],
  );
  return (
    <>
      <Popover data-element-id="agent-memories-popover" className="relative inline-flex">
        {showCount ? (
          <PopoverTrigger
            data-element-id="agent-memories-count-button"
            className="flex items-center text-slate-900 dark:text-white rounded-md font-semibold gap-1 transition-colors text-xs antialiased focus-visible:outline-offset-2 focus-visible:outline-blue-600 px-1.5 py-0.5 -my-0.5 -mx-1.5 sm:hover:bg-slate-900/10 active:bg-slate-900/[15%] sm:dark:hover:bg-white/10 dark:active:bg-white/[15%]"
          >
            <BookIcon className="w-3.5 h-3.5" />
            <span>
              <Trans
                id="{0, plural, one {# memory} other {# memories}}"
                values={{
                  0: items.length,
                }}
              />
            </span>
          </PopoverTrigger>
        ) : (
          <PopoverTrigger
            data-element-id="agent-memories-button"
            aria-label={i18n._("Memories")}
            {...tooltip(i18n._("Memories"))}
            className="inline-flex items-center justify-center text-slate-400 dark:text-slate-500 focus-visible:outline-slate-500 rounded-md p-1 focus-visible:outline-offset-2 hover:bg-slate-900/10 hover:text-slate-600 dark:hover:bg-white/15 dark:hover:text-slate-300"
          >
            <BookIcon className="w-4 h-4" />
          </PopoverTrigger>
        )}
        <ItemsPopoverCard
          data-element-id="agent-memories-panel"
          anchor="bottom"
          className="[--anchor-gap:8px] w-[280px]"
        >
          <MemoriesText>
            <span>
              <Trans id="Memories" />
            </span>
            {items.length > 0 ? (
              <span className="text-slate-400 dark:text-slate-500">({items.length})</span>
            ) : null}
          </MemoriesText>
          {items.length === 0 ? (
            <PopoverEmptyNote>
              <Trans id="No memories" />
            </PopoverEmptyNote>
          ) : (
            <ul
              className="custom-scrollbar mt-2 max-h-[7.5rem] overflow-y-auto"
              data-element-id="agent-memories-list"
            >
              {items.map(({ memory, metadata }) => (
                <li
                  data-element-id="agent-memories-item"
                  data-element-key={memory.id}
                  key={memory.id}
                >
                  <PopoverItemButton
                    data-element-id="agent-memories-item-button"
                    type="button"
                    title={metadata.title}
                    onClick={() => setMemory(memory)}
                  >
                    {metadata.title}
                  </PopoverItemButton>
                </li>
              ))}
            </ul>
          )}
        </ItemsPopoverCard>
      </Popover>
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(open) => {
          if (!open) {
            setMemory(null);
          }
        }}
      />
    </>
  );
}
