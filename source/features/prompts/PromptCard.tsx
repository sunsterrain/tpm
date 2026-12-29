import type { Prompt } from "../../shared/types";
import type { ReactNode } from "react";
import { PromptCardSummary } from "./PromptCardSummary.tsx";

import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { Text } from "../../shared/ui/Text.tsx";

import {
  PromptCardDescription,
  PromptLibraryPromptActionsPanel,
  PromptLibraryPromptItemColumn,
  PromptLibraryPromptTagButton,
} from "./PromptLibraryElements.tsx";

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
      cursor={prompt.isOrgPrompt ? "default" : "pointer"}
      onClick={() => {
        if (!prompt.isOrgPrompt) {
          editPrompt(prompt);
        }
      }}
    >
      <Column gap="3">
        <PromptCardSummary
          promptListLayout={promptListLayout}
          prompt={prompt}
          i18n={i18n}
          toggleFavorite={toggleFavorite}
          ownActions={ownActions}
          applyPrompt={applyPrompt}
        />
        {prompt.description || prompt.tags?.length! > 0 ? (
          <Row gap="4" justify={promptListLayout === "list" ? undefined : "between"}>
            {prompt.description ? (
              <PromptCardDescription
                style={{
                  overflowWrap: "anywhere",
                }}
              >
                {prompt.descriptionMsg ? i18n._(prompt.descriptionMsg) : prompt.description}
              </PromptCardDescription>
            ) : null}
            {prompt.tags?.length ? (
              <Row gap="1">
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
                  <Text scale="xs" tone="grayMuted">
                    +{prompt.tags.length - 3}
                  </Text>
                )}
              </Row>
            ) : null}
          </Row>
        ) : null}
      </Column>
      <PromptLibraryPromptActionsPanel
        data-element-id="prompt-library-prompt-actions-panel"
        data-element-key={prompt.id}
        onClick={(event) => {
          event.stopPropagation();
        }}
        from={promptListLayout === "list" ? "onlyPhone" : undefined}
      >
        <Row>
          <FavoritePromptButton prompt={prompt} toggleFavorite={toggleFavorite} />
          {prompt.isOrgPrompt ? null : (
            <Row>
              <OwnPromptActions {...ownActions} />
            </Row>
          )}
        </Row>
        <UsePromptButton prompt={prompt} applyPrompt={applyPrompt} />
      </PromptLibraryPromptActionsPanel>
    </PromptLibraryPromptItemColumn>
  );
}
