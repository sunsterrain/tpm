import type { FieldProps } from "../../../shared/ui/Field.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { Translate } from "../../../shared/types";

import { Trans } from "@lingui/react";

import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import type { Dispatch, KeyboardEvent, RefObject, SetStateAction } from "react";
import { AgentAutoFillPanel, type AgentAutoFill } from "./AgentAutoFillPanel.tsx";

interface AgentInstructionFieldProps {
  showOrgUserVisibilityLabel: boolean;
  autoFill: AgentAutoFill;
  textareaRef: RefObject<any>;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  translate: Translate;
  instruction: string;
  setInstruction: Dispatch<SetStateAction<string>>;
  handleKeyDown: (event: KeyboardEvent<any>) => void;
  isOrgAdmin: boolean;
  overrideSystemInstruction: boolean;
  setOverrideSystemInstruction: Dispatch<SetStateAction<boolean>>;
}

export function AgentInstructionField({
  showOrgUserVisibilityLabel,
  autoFill,
  textareaRef,
  isGeneratingFields,
  isUpdating,
  translate,
  instruction,
  setInstruction,
  handleKeyDown,
  isOrgAdmin,
  overrideSystemInstruction,
  setOverrideSystemInstruction,
}: AgentInstructionFieldProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <div className="flex justify-between items-center gap-5 w-full">
          <div className="flex flex-wrap gap-1">
            <div className="text-xs text-gray-500">
              <Trans id="This will be used as the system instruction for the AI agent." />
            </div>
            {showOrgUserVisibilityLabel ? (
              <div className="text-xs text-orange-500">
                <Trans id="Your users will not see this instruction." />
              </div>
            ) : null}
          </div>
          <AgentAutoFillPanel fieldName="system-instruction" {...autoFill} />
        </div>
        <AiCharactersSystemInstructionTextArea
          ref={textareaRef}
          data-element-id="ai-characters-system-instruction-input"
          disabled={isGeneratingFields || isUpdating}
          rows={10}
          placeholder={translate(
            "E.g., You are a life coach, you help the user identify and achieve their goals, motivate them, and provide support and encouragement.",
          )}
          value={instruction}
          onChange={(event) => setInstruction(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        {instruction ? (
          <div className="text-xs text-gray-500 mt-1 text-end">
            <Trans
              id="{0} characters"
              values={{
                0: instruction.length?.toLocaleString(),
              }}
            />
          </div>
        ) : null}
      </div>
      <LabeledToggleSwitch
        data-element-id="agents-editor-override-instructions-checkbox"
        className="text-gray-200"
        label={translate("Override system instructions")}
        description={
          isOrgAdmin
            ? translate(
                "By default, the AI agent's instruction will be appended to the global default system instruction (set in Training Data → Global System Instruction). Check this box if you want to skip the Global System Instruction for this AI agent.",
              )
            : translate(
                "By default, the AI agent's instruction will be appended to the app's default system instruction (set in the model settings popup). Check this box if you want to skip the previous system instruction for this AI agent.",
              )
        }
        enabled={overrideSystemInstruction}
        setEnabled={setOverrideSystemInstruction}
      />
    </div>
  );
}

function AiCharactersSystemInstructionTextArea(props: FieldProps) {
  return (
    <TextAreaField
      scale="roomy"
      layout="animated"
      className="rounded-md border border-gray-300 dark:border-gray-500 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 block dark:focus:border-blue-500"
      {...props}
    />
  );
}
