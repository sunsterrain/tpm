import { tooltip } from "../../shared/ui/tooltip.ts";
import { BookIcon } from "../../shared/icons/BookIcon.tsx";
import { useMemo, useState } from "react";
import { MemoryDetailDialog } from "./MemoryDetailDialog.tsx";
import { getMemoryTitleAndDescription } from "./memoryCommandRuntimeHelpers.ts";
import { Popover } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Text } from "../../shared/ui/Text.tsx";
import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import { ItemsPopoverCard } from "../../shared/ui/menus/ItemsPopoverCard.tsx";
import { PopoverEmptyNote } from "../../shared/ui/text/PopoverEmptyNote.tsx";
import { PopoverItemButton } from "../../shared/ui/buttons/PopoverItemButton.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function MemoriesText(props: TextProps) {
  return (
    <Paragraph
      layout="row"
      gap="1"
      px="2"
      className="pt-1"
      scale="xs"
      weight="medium"
      extraClassName="tracking-tight"
      tone="soft"
      {...props}
    />
  );
}

function AgentMemoriesList(props: StackProps) {
  return <Stack scrollbar mt="2" className="max-h-[7.5rem]" overflow="yAuto" {...props} />;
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
            layout="row"
            tone="strong"
            rounded="md"
            weight="semibold"
            gap="1"
            transition="colors"
            scale="xs"
            antialiased
            outlineOffset
            outlineColor="blue"
            px="1.5"
            py="0.5"
            my="-0.5"
            mx="-1.5"
            className="sm:hover:bg-slate-900/10 active:bg-slate-900/[15%] sm:dark:hover:bg-white/10 dark:active:bg-white/[15%]"
          >
            <BookIcon size="3.5" />
            <span>
              <Trans
                id="xcx021"
                /* {0} memories */ values={{
                  0: items.length,
                }}
              />
            </span>
          </PopoverTrigger>
        ) : (
          <PopoverTrigger
            data-element-id="agent-memories-button"
            aria-label={i18n._({
              id: "QCEzof" /* Memories */,
            })}
            {...tooltip(
              i18n._({
                id: "QCEzof" /* Memories */,
              }),
            )}
            layout="inlineCenter"
            tone="faint"
            slateOutline
            rounded="md"
            padding="icon"
            outlineOffset
            className="hover:bg-slate-900/10 hover:text-slate-600 dark:hover:bg-white/15 dark:hover:text-slate-300"
          >
            <BookIcon size="4" />
          </PopoverTrigger>
        )}
        <ItemsPopoverCard
          data-element-id="agent-memories-panel"
          anchor="bottom"
          anchorGap="8"
          w="280px"
        >
          <MemoriesText>
            <span>
              <Trans id="QCEzof" /* Memories */ />
            </span>
            {items.length > 0 ? <Text tone="faint">({items.length})</Text> : null}
          </MemoriesText>
          {items.length === 0 ? (
            <PopoverEmptyNote>
              <Trans id="bzsFGp" /* No memories */ />
            </PopoverEmptyNote>
          ) : (
            <AgentMemoriesList as="ul" data-element-id="agent-memories-list">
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
            </AgentMemoriesList>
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
