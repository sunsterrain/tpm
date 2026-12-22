import { BookIcon } from "../icons/BookIcon.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { MemoryDetailDialog } from "../agents/MemoryDetailDialog.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function AgentMemoriesPopoverView({ memories = [], showCount = false }) {
  let [memory, setMemory] = React.useState(null),
    items = React.useMemo(
      () =>
        memories.map((memory2) => ({
          memory: memory2,
          metadata: getMemoryTitleAndDescription(memory2),
        })),
      [memories],
    );
  return (
    <ReactJsxRuntime.Fragment>
      <Popover
        data-element-id="agent-memories-popover"
        className="relative inline-flex"
      >
        {showCount ? (
          <PopoverButton
            data-element-id="agent-memories-count-button"
            className="text-xs flex items-center antialiased font-semibold gap-1 -mx-1.5 -my-0.5 px-1.5 py-0.5 rounded-md transition-colors text-slate-900 sm:hover:bg-slate-900/10 active:bg-slate-900/[15%] focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-white sm:dark:hover:bg-white/10 dark:active:bg-white/[15%]"
          >
            <BookIcon className="h-3.5 w-3.5" />
            <span>
              <Trans
                id="xcx021"
                values={{
                  0: items.length,
                }}
              />
            </span>
          </PopoverButton>
        ) : (
          <PopoverButton
            data-element-id="agent-memories-button"
            aria-label={i18n._({
              id: "QCEzof",
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "QCEzof",
            })}
            className="inline-flex items-center justify-center rounded-md p-1 text-slate-400 hover:bg-slate-900/10 hover:text-slate-600 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:text-slate-500 dark:hover:bg-white/15 dark:hover:text-slate-300"
          >
            <BookIcon className="h-4 w-4" />
          </PopoverButton>
        )}
        <PopoverPanel
          data-element-id="agent-memories-panel"
          anchor="bottom"
          className="z-[60] w-[280px] rounded-xl bg-white p-2 text-sm shadow-lg ring-1 ring-slate-200 [--anchor-gap:8px] focus:outline-none dark:bg-[--main-dark-popup-color] dark:ring-white/[15%]"
        >
          <Text
            as="p"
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
              <Trans id="QCEzof" />
            </span>
            {items.length > 0 ? (
              <Text tone="faint">({items.length})</Text>
            ) : null}
          </Text>
          {items.length === 0 ? (
            <Text
              as="p"
              px="2"
              py="6"
              layout="center"
              scale="sm"
              italic
              tone="soft"
            >
              <Trans id="bzsFGp" />
            </Text>
          ) : (
            <Stack
              as="ul"
              data-element-id="agent-memories-list"
              scrollbar
              mt="2"
              className="max-h-[7.5rem]"
              overflow="yAuto"
            >
              {items.map(({ memory: memory2, metadata }) => (
                <li
                  data-element-id="agent-memories-item"
                  data-element-key={memory2.id}
                  key={memory2.id}
                >
                  <Button
                    data-element-id="agent-memories-item-button"
                    type="button"
                    title={metadata.title}
                    onClick={() => setMemory(memory2)}
                    className="block"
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
        </PopoverPanel>
      </Popover>
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(value) => {
          value || setMemory(null);
        }}
      />
    </ReactJsxRuntime.Fragment>
  );
}
