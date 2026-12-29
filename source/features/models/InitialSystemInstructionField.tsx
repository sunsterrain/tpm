import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import {
  InitialSystemInstructionSection,
  NewSystemInstructionTextArea,
} from "./ModelSettingsDialogElements.tsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { defaultSystemPrompt } from "../chat/generation/prompts.ts";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { i18n } from "@lingui/core";

interface InitialSystemInstructionFieldProps {
  setInputText: (defaultSystemPrompt: string) => void;
  links: any;
  inputText: string | number | string[];
  handleUpdateModelParameters: () => void;
  setOpen: (value: boolean) => void;
}

export function InitialSystemInstructionField({
  setInputText,
  links,
  inputText,
  handleUpdateModelParameters,
  setOpen,
}: InitialSystemInstructionFieldProps) {
  return (
    <div>
      <SplitRow>
        <InitialSystemInstructionSection>
          <Trans id="MfdckZ" /* Initial System Instruction */ />{" "}
          <LinkButton
            data-element-id="model-settings-system-instruction-reset-button"
            onClick={() => setInputText(defaultSystemPrompt)}
            scale="xs"
          >
            (<Trans id="L-rMC9" /* Reset to default */ />)
          </LinkButton>
        </InitialSystemInstructionSection>
        <TextLink
          data-element-id="model-settings-system-instruction-help-link"
          className="text-xs"
          variant="link"
          target="_blank"
          rel="noreferrer noopener"
          href={links?.initialSystemInstructionGuide || "/guide/initial-system-instruction"}
        >
          <Trans id="zwWKhA" /* Learn more */ />
          {" →"}
        </TextLink>
      </SplitRow>
      <NewSystemInstructionTextArea
        data-element-id="new-system-instruction"
        placeholder={i18n._({
          id: "rHUldn" /* You are a helpful AI assistant. */,
        })}
        value={inputText}
        rows={3}
        onChange={(event) => setInputText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            handleUpdateModelParameters();
            setOpen(false);
          }
        }}
      />
    </div>
  );
}
