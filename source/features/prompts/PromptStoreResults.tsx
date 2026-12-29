import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { tooltip } from "../../shared/ui/tooltip.ts";

import { Trans } from "@lingui/react";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { Agent } from "../../shared/types";
import { toggleInList } from "../../shared/utils/toggleSelection.ts";

interface PromptStoreResultsProps {
  searchText: string;
  visiblePrompts: Agent[] | Record<string, any>[];
  isSelectingMultiple: boolean;
  selectedPromptIDs: string[];
  setSelectedPromptIDs: Dispatch<SetStateAction<string[]>>;
  onSelected: (event: string[]) => void;
}

export function PromptStoreResults({
  searchText,
  visiblePrompts,
  isSelectingMultiple,
  selectedPromptIDs,
  setSelectedPromptIDs,
  onSelected,
}: PromptStoreResultsProps) {
  return (
    <div className="@container overflow-auto my-2">
      {searchText && visiblePrompts.length === 0 ? (
        <div className="text-slate-600 dark:text-slate-400 text-base text-center">
          <Trans id="No prompts found" />
        </div>
      ) : null}
      <div className="grid @[750px]:grid-cols-2 gap-4">
        {visiblePrompts.map((item: any) => {
          const { tag } = item;
          return (
            <PromptTagRow key={item.id}>
              <div className="flex flex-col gap-4">
                <h3 className="leading-5 line-clamp-1 text-lg font-semibold">{item.title}</h3>
                <p
                  style={{
                    overflowWrap: "anywhere",
                  }}
                  className="line-clamp-1"
                >
                  {item.prompt}
                </p>
                <div className="flex flex-wrap items-center gap-1 text-slate-600 dark:text-slate-400 text-xs leading-5">
                  <Trans
                    id="Tags: {promptTag}"
                    values={{
                      promptTag: tag,
                    }}
                  />
                </div>
              </div>
              {isSelectingMultiple ? (
                <LabeledCheckbox
                  data-element-id="prompt-store-prompt-checkbox"
                  data-element-key={item.id}
                  checked={selectedPromptIDs.includes(item.id)}
                  onChange={() => {
                    setSelectedPromptIDs((previousItems) => toggleInList(previousItems, item.id));
                  }}
                />
              ) : (
                <PromptStorePromptAddButton
                  data-element-id="prompt-store-prompt-add-button"
                  data-element-key={item.id}
                  onClick={() => {
                    onSelected([item.id]);
                    setSelectedPromptIDs([]);
                  }}
                  {...tooltip(CoreI18n._("Add"))}
                >
                  <PlusIcon />
                </PromptStorePromptAddButton>
              )}
            </PromptTagRow>
          );
        })}
      </div>
    </div>
  );
}

function PromptTagRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-xl gap-4 h-full w-full"
      {...props}
    />
  );
}

function PromptStorePromptAddButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm px-3 py-1.5 border text-white border-transparent bg-green-600 shadow-sm disabled:bg-gray-400 h-fit hover:bg-green-600/80 active:bg-green-600/75 focus:ring-green-600"
      {...props}
    />
  );
}
