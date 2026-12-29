import { Field } from "../../../../shared/ui/Field.tsx";

import { Trans } from "@lingui/react";

import { chatSortOptions } from "../chatSortOptions.ts";

import type { I18n } from "@lingui/core";
import type { Dispatch, SetStateAction } from "react";

interface ChatSortOptionsProps {
  draftSortOption: string;
  setDraftSortOption: Dispatch<SetStateAction<string>>;
  i18n: I18n;
}

export function ChatSortOptions({
  draftSortOption,
  setDraftSortOption,
  i18n,
}: ChatSortOptionsProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-slate-600 dark:text-slate-400 uppercase tracking-wide text-xs font-semibold pt-1 px-2">
        <Trans id="Sort by" />
      </div>
      <div
        data-element-id="chat-filter-sort-options-list"
        className="max-h-[200px] overflow-y-auto custom-scrollbar"
      >
        {chatSortOptions.map((chatSortOption) => (
          <label
            data-element-id="chat-filter-sort-option-item"
            data-element-key={chatSortOption.id}
            className="flex items-center text-base gap-2 rounded-[10px] px-2 py-1.5 w-full transition-colors cursor-pointer sm:text-sm hover:bg-slate-900/10 dark:hover:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25"
            key={chatSortOption.id}
          >
            <Field
              className="w-5 bg-slate-100 focus:ring-blue-600 h-5 border-slate-400 text-blue-600 cursor-pointer"
              data-element-id="chat-filter-sort-option-input"
              type="radio"
              checked={chatSortOption.id === draftSortOption}
              onChange={() => setDraftSortOption(chatSortOption.id)}
            />
            <span className="truncate font-semibold">{i18n._(chatSortOption.name)}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
