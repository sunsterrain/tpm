import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { Trans, useLingui } from "@lingui/react";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { DEFAULT_FUNCTION_SPEC } from "./pluginDefinitions.ts";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginFunctionSpecFieldProps {
  json: string;
  setJson: Dispatch<SetStateAction<string>>;
  disabled: boolean;
}

export function PluginFunctionSpecField({ json, setJson, disabled }: PluginFunctionSpecFieldProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-2">
      <FieldHeading
        label={
          <>
            <Trans id="OpenAI Function Spec" />
            {" *"}
          </>
        }
        hint={
          <Trans
            id={
              "A JSON string that describes to the AI assistant what the function does and how to use it. Must strictly follow OpenAI's document about function call. See <0>Instructions & Examples here</0>."
            }
            components={{
              0: (
                <InlineLink
                  data-element-id="plugins-function-spec-docs-link"
                  href="https://platform.openai.com/docs/guides/function-calling"
                  target="_blank"
                  rel="noreferrer"
                />
              ),
            }}
          />
        }
      />
      <TextLinkButton
        data-element-id="plugins-function-fill-example-spec-button"
        type="button"
        onClick={() => {
          if (
            json.trim() !== JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2) &&
            (!json.trim() ||
              window.confirm(
                translate("This will overwrite your current OpenAI Function Spec. Are you sure?"),
              ))
          ) {
            setJson(JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2));
          }
        }}
        className="flex items-end ms-auto"
        disabled={disabled}
      >
        <Trans id="Fill example OpenAI Spec" />
      </TextLinkButton>
      <div>
        <StyledTextarea
          dir="ltr"
          data-element-id="plugins-function-spec-textarea"
          disabled={disabled}
          placeholder={translate("Put your OpenAI Function Spec here...")}
          autoComplete="off"
          value={json}
          onChange={(event) => setJson(event.target.value)}
          rows={5}
        />
        <ParserOverridingErrorMessageView
          json={json}
          parser={JSON.parse}
          overridingErrorMessage={translate(
            "Invalid OpenAI Function Spec. Please check your JSON.",
          )}
        />
      </div>
    </div>
  );
}
