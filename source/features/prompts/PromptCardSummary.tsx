import type { ComponentProps, ElementType, ReactNode } from "react";

import type { Prompt } from "../../shared/types";

import { Trans } from "@lingui/react";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";

import { HexagonCircleIcon } from "../../shared/icons/HexagonCircleIcon.tsx";
import { PromptLibraryIcon } from "../../shared/icons/PromptLibraryIcon.tsx";
import { FavoritePromptButton, OwnPromptActions } from "./PromptCardActions.tsx";
import { UsePromptButton } from "./UsePromptButton.tsx";
import { countPromptParts } from "./promptList.ts";
import type { I18n } from "@lingui/core";

interface PromptCardSummaryProps {
  promptListLayout: string;
  prompt: Prompt;
  i18n: I18n;
  toggleFavorite: (promptToToggle: any) => void;
  ownActions: {
    prompt: Prompt;
    duplicatePrompt: (promptToCopy: { title: ReactNode }) => void;
    editPrompt: (prompt: Prompt) => void;
    deletePrompt: (prompt: Prompt) => void;
  };
  applyPrompt: (prompt: Prompt) => void;
}

/** Title of a prompt card with its counts; in the list layout also the actions. */
export function PromptCardSummary({
  promptListLayout,
  prompt,
  i18n,
  toggleFavorite,
  ownActions,
  applyPrompt,
}: PromptCardSummaryProps) {
  const { numVars, numAgents, numQueue } = countPromptParts(prompt.prompt);
  return (
    <div className="flex justify-between items-center gap-4">
      <div
        className={`flex gap-4 min-w-0 justify-between w-full ${promptListLayout === "list" ? "sm:justify-start" : ""} ${promptListLayout === "list" ? "sm:w-auto" : ""}`}
      >
        <h3 className="truncate leading-5 text-lg font-semibold">
          {prompt.titleMsg ? i18n._(prompt.titleMsg) : prompt.title}
        </h3>
        {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
          <PromptPartCounts numVars={numVars} numAgents={numAgents} numQueue={numQueue} />
        ) : null}
      </div>
      {promptListLayout === "list" ? (
        <div
          className="hidden sm:flex items-center sm:w-auto w-0"
          data-element-id="prompt-library-prompt-row-actions-panel"
          data-element-key={prompt.id}
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          <FavoritePromptButton prompt={prompt} toggleFavorite={toggleFavorite} />
          {prompt.isOrgPrompt ? null : <OwnPromptActions {...ownActions} />}
          <div className="ms-2">
            <UsePromptButton prompt={prompt} applyPrompt={applyPrompt} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface PromptPartCountsProps {
  numVars: any;
  numAgents: any;
  numQueue: any;
}

function PromptPartCounts({ numVars, numAgents, numQueue }: PromptPartCountsProps) {
  return (
    <VariableSection>
      {numVars! > 0 ? (
        <PromptPartCount icon={HexagonCircleIcon} count={numVars}>
          {numVars === 1 ? <Trans id="variable" /> : <Trans id="variables" />}
        </PromptPartCount>
      ) : null}
      {numAgents! > 0 ? (
        <PromptPartCount icon={ChatbotIcon} count={numAgents}>
          {numAgents === 1 ? <Trans id="agent" /> : <Trans id="agents" />}
        </PromptPartCount>
      ) : null}
      {numQueue! > 0 ? (
        <PromptPartCount icon={PromptLibraryIcon} count={numQueue}>
          <Trans id="queue" />
        </PromptPartCount>
      ) : null}
    </VariableSection>
  );
}

interface PromptPartCountProps {
  icon: ElementType<any>;
  count: ReactNode;
  children: ReactNode;
}

function PromptPartCount({ icon: Icon, count, children }: PromptPartCountProps) {
  return (
    <div className="flex items-center text-xs gap-x-1">
      <Icon className="w-3 h-3" />
      {count} {children}
    </div>
  );
}

function VariableSection(props: ComponentProps<"div">) {
  return (
    <div
      className="text-gray-500 dark:text-gray-400 flex items-center justify-end gap-x-2 whitespace-nowrap sm:opacity-0 sm:w-0 group-hover:opacity-100 group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto"
      {...props}
    />
  );
}
