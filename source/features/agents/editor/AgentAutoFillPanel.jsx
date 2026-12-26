import { AgentsEditorAutoFillButton } from "./AgentsEditorAutoFillButton.jsx";
import { SpinnerIcon, MagicWandDuotoneIcon } from "../../../shared/icons/libraryIcons.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { Listbox } from "@headlessui/react";
import { AgentsEditorAutoFillModelButton } from "./AgentsEditorAutoFillModelButton.jsx";

/** Offer to fill in a field of the agent with AI. */
export function AgentAutoFillPanel({
  fieldName,
  agentTitle,
  isGeneratingFields,
  getAgentFields,
  allowSelectModelAutoFill,
  canFillWithAI,
  getModelToAutoFillCharacter,
  setModelToAutoFillCharacter,
  availableModels,
}) {
  return (
    <fieldset
      data-element-id="agents-editor-auto-fill-panel"
      data-element-key={fieldName}
      className="inline-flex items-center rounded-lg disabled:opacity-50"
      disabled={!agentTitle.trim() || isGeneratingFields}
    >
      <AgentsEditorAutoFillButton
        icon={
          isGeneratingFields ? (
            <SpinnerIcon className="h-4 w-4 animate-spin" />
          ) : (
            <MagicWandDuotoneIcon className="h-4 w-4" />
          )
        }
        data-element-id="agents-editor-auto-fill-button"
        onClick={() => getAgentFields(fieldName)}
        className={joinClassNames(
          "h-fit rounded-s-md focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900",
          allowSelectModelAutoFill ? "rounded-e-none" : "rounded-e-md",
        )}
      >
        <Trans id="xBo-m8" /* Auto fill */ />
        {canFillWithAI ? null : <span className="ms-1">🔒</span>}
      </AgentsEditorAutoFillButton>
      {allowSelectModelAutoFill ? (
        <Listbox value={getModelToAutoFillCharacter} onChange={setModelToAutoFillCharacter}>
          <AgentsEditorAutoFillModelButton
            availableModels={availableModels}
            modelID={getModelToAutoFillCharacter}
          />
        </Listbox>
      ) : null}
    </fieldset>
  );
}
