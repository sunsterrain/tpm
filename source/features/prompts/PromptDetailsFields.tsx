import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import { PencilSparkleIcon } from "../../shared/icons/PencilSparkleIcon.tsx";

import { PromptGroupCaption } from "./ui/PromptGroupCaption.tsx";

import { Trans, useLingui } from "@lingui/react";

import { CaptionedHeading } from "../../shared/ui/common/CaptionedHeading.tsx";
import { PromptTextArea } from "./ui/PromptTextArea.tsx";
import { InlineCode } from "./ui/InlineCode.tsx";
import type { KeyboardEvent, RefObject, Dispatch } from "react";

interface PromptDetailsFieldsProps {
  inputRef: RefObject<HTMLInputElement | null>;
  title: string | number | string[];
  setTitle: Dispatch<any>;
  handleKeyDown: (event: KeyboardEvent<any> | KeyboardEvent<HTMLTextAreaElement>) => void;
  loading: boolean | undefined;
  description: string | number | string[];
  setDescription: (value: string) => void;
  firstExampleVariable: string;
  secondExampleVariable: string;
  customExampleVariable: string;
  prompt: string | number | string[];
  setPrompt: (value: string) => void;
}

export function PromptDetailsFields({
  inputRef,
  title,
  setTitle,
  handleKeyDown,
  loading,
  description,
  setDescription,
  firstExampleVariable,
  secondExampleVariable,
  customExampleVariable,
  prompt,
  setPrompt,
}: PromptDetailsFieldsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex flex-col gap-4">
      <PromptGroupCaption>
        <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
        <Trans id="Prompt Details" />
      </PromptGroupCaption>
      <div className="space-y-2">
        <div data-element-id="add-new-prompt-title" className="font-medium">
          <Trans id="Title" />
          <span className="text-red-500 text-sm">*</span>
        </div>
        <AddNewPromptTitle
          data-element-id="add-new-prompt-title-input"
          ref={inputRef}
          type="text"
          placeholder={translate("Prompt Title (e.g., 'Domain Names Inspirations')")}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
      </div>
      <div className="space-y-2">
        <CaptionedHeading
          data-element-id="add-new-prompt-description"
          title={<Trans id="Description" />}
          caption={<Trans id="Describe what the prompt does for the user." />}
        />
        <PromptTextArea
          data-element-id="add-new-prompt-description-input"
          type="text"
          placeholder={translate("E.g., A list of domain names based on topics")}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
      </div>
      <div className="space-y-2">
        <CaptionedHeading
          data-element-id="add-new-prompt-description"
          title={
            <>
              <Trans id="Prompt" />
              <span className="text-red-500 text-sm">*</span>
            </>
          }
          caption={
            <Trans
              id="Use <0>{field1Variable}</0> <1>{field2Variable}</1> <2>{otherVariable}</2> to indicate the fill in the blank part."
              values={{
                field1Variable: firstExampleVariable,
                field2Variable: secondExampleVariable,
                otherVariable: customExampleVariable,
              }}
              components={{
                0: <InlineCode />,
                1: <InlineCode />,
                2: <InlineCode />,
              }}
            />
          }
        />
        <PromptTextArea
          data-element-id="add-new-prompt-input"
          minRows={14}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder={translate("Enter your prompt here...")}
        />
      </div>
    </div>
  );
}

function AddNewPromptTitle(props: FieldProps) {
  return (
    <Field
      scale="roomy"
      layout="animated"
      className="rounded-md border border-gray-300 dark:border-gray-500 focus:border-blue-600 dark:focus:border-blue-600 dark:bg-zinc-700 block focus:ring-blue-600 disabled:opacity-50"
      {...props}
    />
  );
}
