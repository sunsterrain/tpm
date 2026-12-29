import type { Model } from "../../../shared/types";
import { Text } from "../../../shared/ui/Text.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import { SpinnerIcon, MagicWandDuotoneIcon } from "../../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { Listbox } from "@headlessui/react";
import { AgentsEditorAutoFillModelButton } from "./AgentsEditorAutoFillModelButton.tsx";

function AgentsEditorAutoFillButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      weight="medium"
      layout="row"
      gap="1"
      scale="xs"
      padding="mini"
      wrap="nowrap"
      position="relative"
      {...props}
    />
  );
}

interface AgentAutoFillPanelProps {
  fieldName: string;
  agentTitle: string;
  isGeneratingFields: boolean;
  getAgentFields: (fieldName: string) => void;
  allowSelectModelAutoFill: boolean;
  canFillWithAI: boolean;
  getModelToAutoFillCharacter: string;
  setModelToAutoFillCharacter: (modelID: string) => void;
  availableModels: Model[];
}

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
}: AgentAutoFillPanelProps) {
  return (
    <Box
      as="fieldset"
      data-element-id="agents-editor-auto-fill-panel"
      data-element-key={fieldName}
      layout="inline"
      align="center"
      rounded="lg"
      fadedWhenDisabled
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
        fitHeight
        roundedStart="md"
        focusLayer="10"
        focusVisibleRing="2"
        joined={allowSelectModelAutoFill ? "start" : undefined}
        roundedEnd={allowSelectModelAutoFill ? undefined : "md"}
        className="focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"
      >
        <Trans id="xBo-m8" /* Auto fill */ />
        {canFillWithAI ? null : <Text ms="1">🔒</Text>}
      </AgentsEditorAutoFillButton>
      {allowSelectModelAutoFill ? (
        <Listbox value={getModelToAutoFillCharacter} onChange={setModelToAutoFillCharacter}>
          <AgentsEditorAutoFillModelButton
            availableModels={availableModels}
            modelID={getModelToAutoFillCharacter}
          />
        </Listbox>
      ) : null}
    </Box>
  );
}
