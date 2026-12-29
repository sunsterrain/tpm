import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { SearchInput } from "../../../shared/ui/SearchInput.tsx";
import { i18n } from "@lingui/core";
import { PrefixedSelect } from "../../../shared/ui/PrefixedSelect.tsx";

import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

import { getMemoryScopeLabel, memoryScopeStyles } from "../memoriesHelpers.ts";
import { formatDistanceToNow } from "date-fns";

import { MemoryTagChip } from "../ui/MemoryTagChip.tsx";

import { Trans } from "@lingui/react";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { MemoryDetailDialog } from "../MemoryDetailDialog.tsx";
import type { getMemoryTitleAndDescription } from "../memoryCommandRuntimeHelpers.ts";

function MemoriesEmptyMessage(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-500 dark:text-slate-400 w-full rounded-xl text-sm text-center px-4 py-8 border-dashed border-2 border-slate-300 dark:border-slate-600"
      {...props}
    />
  );
}

function MemoryItemOpenButton(props: ButtonProps) {
  return (
    <Button
      className="flex gap-3 text-start cursor-pointer flex-1 min-w-0 items-start"
      {...props}
    />
  );
}

function getUpdatedLabel(timestamp: number) {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime())
    ? ""
    : formatDistanceToNow(date, {
        addSuffix: true,
      });
}

interface MemoryResultsProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  scopeFilter: string;
  setScopeFilter: Dispatch<SetStateAction<string>>;
  scopeOptions: { value: string; label: string }[];
  sortedMemories: any[];
  emptyMessage: string;
  getScope: (value: { scope: any; entityID: string }) => any;
  setMemory: (item: null) => void;
  memoryDetailsByID: Map<any, ReturnType<typeof getMemoryTitleAndDescription>>;
  deleteMemory: (memoryToDelete: any) => Promise<void>;
  memory: any;
}

export function MemoryResults({
  searchText,
  setSearchText,
  scopeFilter,
  setScopeFilter,
  scopeOptions,
  sortedMemories,
  emptyMessage,
  getScope,
  setMemory,
  memoryDetailsByID,
  deleteMemory,
  memory,
}: MemoryResultsProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center w-full min-w-0 gap-2">
        <SearchInput
          data-element-id="memory-search-input"
          containerClassName="min-w-0 flex-1"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder={i18n._("Find memories")}
        />
        <PrefixedSelect
          data-element-id="memory-scope-filter-select"
          value={scopeFilter}
          onChange={(event) => setScopeFilter(event.target.value)}
          options={scopeOptions}
          containerClassName="!w-auto !min-w-0 !grow-0 shrink-0"
          className="!w-auto"
        />
      </div>
      {sortedMemories.length === 0 ? (
        <MemoriesEmptyMessage>{emptyMessage}</MemoriesEmptyMessage>
      ) : (
        <ul className="space-y-1">
          {sortedMemories.map((item) => {
            const memoryScopeLabel =
              item.scope === "global"
                ? getMemoryScopeLabel(item.scope)
                : getScope({
                    scope: item.scope,
                    entityID: item.entityID,
                  });
            const updatedLabel = getUpdatedLabel(item.updatedAt);
            const memoryScopeStyle = memoryScopeStyles[item.scope] || memoryScopeStyles.global;
            const Icon = memoryScopeStyle.Icon;
            return (
              <li
                className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-100 dark:hover:bg-white/10"
                data-element-id="memory-item"
                data-element-key={item.id}
                key={item.id}
              >
                <MemoryItemOpenButton
                  data-element-id="memory-item-open-button"
                  type="button"
                  onClick={() => setMemory(item)}
                >
                  <div
                    className={`flex items-center justify-center shrink-0 rounded-lg mt-0.5 h-8 w-8 ${memoryScopeStyle.className ?? ""}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold truncate text-slate-900 dark:text-slate-100">
                      {memoryDetailsByID.get(item.id)!.title}
                    </div>
                    <div className="flex flex-wrap mt-1 items-center gap-x-2 gap-y-1">
                      <MemoryTagChip>{memoryScopeLabel}</MemoryTagChip>
                      {updatedLabel ? (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          <Trans
                            id="Updated {updatedLabel}"
                            values={{
                              updatedLabel,
                            }}
                          />
                        </span>
                      ) : null}
                    </div>
                  </div>
                </MemoryItemOpenButton>
                <ConfirmationButton
                  data-element-id="memory-item-delete-button"
                  className="font-medium text-sm shrink-0 text-red-500 hover:underline"
                  onConfirmed={() => deleteMemory(item)}
                >
                  <Trans id="Delete" />
                </ConfirmationButton>
              </li>
            );
          })}
        </ul>
      )}
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(open) => {
          if (!open) {
            setMemory(null);
          }
        }}
      />
    </div>
  );
}
