import { BookIcon } from "../icons/BookIcon.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { MemoryDetailDialog } from "../agents/MemoryDetailDialog.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { FaintSlateText } from "../components/text/Text.jsx";
import { AgentMemoriesList } from "../components/layout/AgentMemoriesList.jsx";
import { AgentMemoriesItemButton } from "../components/buttons/AgentMemoriesItemButton.jsx";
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
          <p className="flex items-center gap-1 px-2 pt-1 text-xs font-medium tracking-tight text-slate-500 dark:text-slate-400">
            <span>
              <Trans id="QCEzof" />
            </span>
            {items.length > 0 ? (
              <FaintSlateText>({items.length})</FaintSlateText>
            ) : null}
          </p>
          {0 === items.length ? (
            <p className="px-2 py-6 text-center text-sm italic text-slate-500 dark:text-slate-400">
              <Trans id="bzsFGp" />
            </p>
          ) : (
            <AgentMemoriesList>
              {items.map(({ memory: memory2, metadata }) => (
                <li
                  data-element-id="agent-memories-item"
                  data-element-key={memory2.id}
                  key={memory2.id}
                >
                  <AgentMemoriesItemButton
                    type="button"
                    title={metadata.title}
                    onClick={() => setMemory(memory2)}
                  >
                    {metadata.title}
                  </AgentMemoriesItemButton>
                </li>
              ))}
            </AgentMemoriesList>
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
