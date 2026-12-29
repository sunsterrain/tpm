import type { ComponentProps, ReactNode } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import type { Prompt } from "../../shared/types";
import { PromptCardSummary } from "./PromptCardSummary.tsx";

import { FavoritePromptButton, OwnPromptActions } from "./PromptCardActions.tsx";
import { UsePromptButton } from "./UsePromptButton.tsx";
import type { I18n } from "@lingui/core";

interface PromptCardProps {
  prompt: Prompt;
  promptListLayout: string;
  i18n: I18n;
  setSelectedTags: (value: string[]) => void;
  toggleFavorite: (promptToToggle: any) => void;
  duplicatePrompt: (promptToCopy: { title: ReactNode }) => void;
  editPrompt: (prompt: Prompt) => void;
  deletePrompt: (prompt: Prompt) => void;
  applyPrompt: (prompt: Prompt) => void;
}

/** One prompt in the library, as a card in the grid or a row in the list. */
export function PromptCard({
  prompt,
  promptListLayout,
  i18n,
  setSelectedTags,
  toggleFavorite,
  duplicatePrompt,
  editPrompt,
  deletePrompt,
  applyPrompt,
}: PromptCardProps) {
  const ownActions = { prompt, duplicatePrompt, editPrompt, deletePrompt };
  return (
    <PromptLibraryPromptItemColumn
      data-element-id="prompt-library-prompt-item"
      data-element-key={prompt.id}
      className={prompt.isOrgPrompt ? "cursor-default" : "cursor-pointer"}
      onClick={() => {
        if (!prompt.isOrgPrompt) {
          editPrompt(prompt);
        }
      }}
    >
      <div className="flex flex-col gap-3">
        <PromptCardSummary
          promptListLayout={promptListLayout}
          prompt={prompt}
          i18n={i18n}
          toggleFavorite={toggleFavorite}
          ownActions={ownActions}
          applyPrompt={applyPrompt}
        />
        {prompt.description || prompt.tags?.length! > 0 ? (
          <div
            className={`flex items-center gap-4 ${promptListLayout === "list" ? "" : "justify-between"}`}
          >
            {prompt.description ? (
              <p
                className="text-sm line-clamp-1 first-letter:capitalize text-gray-800 dark:text-gray-300"
                style={{
                  overflowWrap: "anywhere",
                }}
              >
                {prompt.descriptionMsg ? i18n._(prompt.descriptionMsg) : prompt.description}
              </p>
            ) : null}
            {prompt.tags?.length ? (
              <div className="flex items-center gap-1">
                {prompt.tags.slice(0, 3).map((tag: any) => (
                  <PromptLibraryPromptTagButton
                    data-element-id="prompt-library-prompt-tag-button"
                    data-element-key={tag.id}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedTags([tag]);
                    }}
                    key={tag.id}
                  >
                    {tag.name}
                  </PromptLibraryPromptTagButton>
                ))}
                {prompt.tags.length > 3 && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    +{prompt.tags.length - 3}
                  </span>
                )}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      <PromptLibraryPromptActionsPanel
        data-element-id="prompt-library-prompt-actions-panel"
        data-element-key={prompt.id}
        onClick={(event) => {
          event.stopPropagation();
        }}
        className={promptListLayout === "list" ? "sm:hidden" : ""}
      >
        <div className="flex items-center">
          <FavoritePromptButton prompt={prompt} toggleFavorite={toggleFavorite} />
          {prompt.isOrgPrompt ? null : (
            <div className="flex items-center">
              <OwnPromptActions {...ownActions} />
            </div>
          )}
        </div>
        <UsePromptButton prompt={prompt} applyPrompt={applyPrompt} />
      </PromptLibraryPromptActionsPanel>
    </PromptLibraryPromptItemColumn>
  );
}

function PromptLibraryPromptItemColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col justify-between gap-4 w-full p-4 rounded-xl border h-full group border-gray-200 dark:border-gray-600 transition-all hover:shadow-md ${className ?? ""}`}
      {...props}
    />
  );
}

function PromptLibraryPromptTagButton(props: ButtonProps) {
  return (
    <Button
      className="inline-flex items-center px-2 py-1 text-gray-700 dark:text-gray-300 rounded-md font-medium transition-all text-xs gap-x-1.5 whitespace-normal sm:whitespace-nowrap ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus-visible:outline-gray-600 dark:hover:bg-gray-600/30 dark:ring-gray-600"
      {...props}
    />
  );
}

function PromptLibraryPromptActionsPanel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`items-center justify-between gap-4 w-full pt-3 border-t flex border-gray-100 dark:border-zinc-800 ${className ?? ""}`}
      {...props}
    />
  );
}
