import type { Translate } from "../../../shared/types";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import {
  AiCharactersSystemInstructionTextArea,
  CharactersSection,
} from "./AgentIdentityElements.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import type { Dispatch, KeyboardEvent, ReactNode, RefObject, SetStateAction } from "react";

interface AgentInstructionFieldProps {
  showOrgUserVisibilityLabel: boolean;
  renderFieldset: (fieldName: string) => ReactNode;
  textareaRef: RefObject<any>;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  _: Translate;
  instruction: string;
  setInstruction: Dispatch<SetStateAction<string>>;
  handleKeyDown: (event: KeyboardEvent<any>) => void;
  isOrgAdmin: boolean;
  overrideSystemInstruction: boolean;
  setOverrideSystemInstruction: Dispatch<SetStateAction<boolean>>;
}

export function AgentInstructionField({
  showOrgUserVisibilityLabel,
  renderFieldset,
  textareaRef,
  isGeneratingFields,
  isUpdating,
  _,
  instruction,
  setInstruction,
  handleKeyDown,
  isOrgAdmin,
  overrideSystemInstruction,
  setOverrideSystemInstruction,
}: AgentInstructionFieldProps) {
  return (
    <Stack space="3">
      <Stack space="2">
        <SplitRow gap="5" fullWidth>
          <WrappingRow gap="1">
            <Text as="div" scale="xs" tone="captionGray">
              <Trans
                id="BHoBQr" /* This will be used as the system instruction for the AI agent. */
              />
            </Text>
            {showOrgUserVisibilityLabel ? (
              <Text as="div" scale="xs" tone="warning">
                <Trans id="t03RMp" /* Your users will not see this instruction. */ />
              </Text>
            ) : null}
          </WrappingRow>
          {renderFieldset("system-instruction")}
        </SplitRow>
        <AiCharactersSystemInstructionTextArea
          ref={textareaRef}
          data-element-id="ai-characters-system-instruction-input"
          disabled={isGeneratingFields || isUpdating}
          rows={10}
          placeholder={_({
            id: "mLbNlk" /* E.g., You are a life coach, you help the user identify and achieve their goals, motivate t... */,
          })}
          value={instruction}
          onChange={(event) => setInstruction(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        {instruction ? (
          <CharactersSection>
            <Trans
              id="bVQ97w"
              /* {0} characters */ values={{
                0: instruction.length?.toLocaleString(),
              }}
            />
          </CharactersSection>
        ) : null}
      </Stack>
      <LabeledToggleSwitch
        data-element-id="agents-editor-override-instructions-checkbox"
        className="text-gray-200"
        label={_({
          id: "kzRPrD" /* Override system instructions */,
        })}
        description={
          isOrgAdmin
            ? _({
                id: "DkI3Vf" /* By default, the AI agent's instruction will be appended to the global default system instr... */,
              })
            : _({
                id: "nn8KcR" /* By default, the AI agent's instruction will be appended to the app's default system instru... */,
              })
        }
        enabled={overrideSystemInstruction}
        setEnabled={setOverrideSystemInstruction}
      />
    </Stack>
  );
}
