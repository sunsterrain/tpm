import type { FieldProps } from "../../shared/ui/Field.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";

import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { defaultSystemPrompt } from "../chat/generation/prompts.ts";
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
      <div className="flex justify-between items-center">
        <div className="block text-sm font-medium leading-6">
          <Trans id="Initial System Instruction" />{" "}
          <LinkButton
            data-element-id="model-settings-system-instruction-reset-button"
            onClick={() => setInputText(defaultSystemPrompt)}
            className="text-xs"
          >
            (<Trans id="Reset to default" />)
          </LinkButton>
        </div>
        <a
          data-element-id="model-settings-system-instruction-help-link"
          className="text-xs hover:underline text-blue-500"
          target="_blank"
          rel="noreferrer noopener"
          href={links?.initialSystemInstructionGuide || "/guide/initial-system-instruction"}
        >
          <Trans id="Learn more" />
          {" →"}
        </a>
      </div>
      <NewSystemInstructionTextArea
        data-element-id="new-system-instruction"
        placeholder={i18n._("You are a helpful AI assistant.")}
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

function NewSystemInstructionTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="ringed"
      scale="selectCompact"
      layout="borderless"
      className="rounded-md dark:bg-zinc-800 mt-2 disabled:text-gray-500 dark:ring-gray-500 dark:focus:ring-blue-500"
      {...props}
    />
  );
}
