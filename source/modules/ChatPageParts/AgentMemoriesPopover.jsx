import { BookIcon } from "../icons/BookIcon.jsx";
import { useMemo, useState } from "react";
import "../ChatPage.jsx";
import { MemoryDetailDialog } from "../agents/MemoryDetailDialog.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { Popover } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
export function AgentMemoriesPopover({ memories = [], showCount = false }) {
  const [memory, setMemory] = useState(null);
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
      <Popover
        data-element-id="agent-memories-popover"
        className="relative inline-flex"
      >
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
            className="-mx-1.5 -my-0.5 py-0.5 sm:hover:bg-slate-900/10 active:bg-slate-900/[15%] sm:dark:hover:bg-white/10 dark:active:bg-white/[15%]"
          >
            <BookIcon className="h-3.5 w-3.5" />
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
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "QCEzof" /* Memories */,
            })}
            layout="inlineCenter"
            tone="faint"
            slateOutline
            rounded="md"
            padding="icon"
            outlineOffset
            className="hover:bg-slate-900/10 hover:text-slate-600 dark:hover:bg-white/15 dark:hover:text-slate-300"
          >
            <BookIcon className="h-4 w-4" />
          </PopoverTrigger>
        )}
        <PopoverCard
          data-element-id="agent-memories-panel"
          anchor="bottom"
          surface="popup"
          rounded="xl"
          padding="2"
          anchorGap="8"
          layer="60"
          textSize="sm"
          className="w-[280px]"
        >
          <Paragraph
            layout="row"
            gap="1"
            px="2"
            className="pt-1"
            scale="xs"
            weight="medium"
            extraClassName="tracking-tight"
            tone="soft"
          >
            <span>
              <Trans id="QCEzof" /* Memories */ />
            </span>
            {items.length > 0 ? (
              <Text tone="faint">({items.length})</Text>
            ) : null}
          </Paragraph>
          {items.length === 0 ? (
            <Paragraph
              px="2"
              py="6"
              layout="center"
              scale="sm"
              italic
              tone="soft"
            >
              <Trans id="bzsFGp" /* No memories */ />
            </Paragraph>
          ) : (
            <Stack
              as="ul"
              data-element-id="agent-memories-list"
              scrollbar
              mt="2"
              className="max-h-[7.5rem]"
              overflow="yAuto"
            >
              {items.map(({ memory, metadata }) => (
                <li
                  data-element-id="agent-memories-item"
                  data-element-key={memory.id}
                  key={memory.id}
                >
                  <Button
                    data-element-id="agent-memories-item-button"
                    type="button"
                    title={metadata.title}
                    onClick={() => setMemory(memory)}
                    layout="block"
                    fullWidth
                    cursor="pointer"
                    truncate
                    rounded="md"
                    padding="mini"
                    align="start"
                    scale="xs"
                    extraClassName="leading-4 text-slate-700 hover:bg-slate-900/10 dark:text-slate-300 dark:hover:bg-white/10"
                  >
                    {metadata.title}
                  </Button>
                </li>
              ))}
            </Stack>
          )}
        </PopoverCard>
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
