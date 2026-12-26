import { Stack } from "../../../shared/ui/Stack.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import {
  AiCharactersSystemInstructionTextArea,
  CharactersSection,
} from "./AgentIdentityElements.jsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";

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
}) {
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
