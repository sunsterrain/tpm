import { Stack } from "../../shared/ui/Stack.tsx";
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
    <Stack space="2">
      <FieldHeading
        label={
          <>
            <Trans id="7HIUd6" /* OpenAI Function Spec */ />
            {" *"}
          </>
        }
        hint={
          <Trans
            id="i39oBj"
            /* A JSON string that describes to the AI assistant what the function does and how to use it.... */ components={{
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
                translate({
                  id: "cKyvOf" /* This will overwrite your current OpenAI Function Spec. Are you sure? */,
                }),
              ))
          ) {
            setJson(JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2));
          }
        }}
        layout="plainRow"
        align="end"
        ms="auto"
        disabled={disabled}
      >
        <Trans id="Ft7ytC" /* Fill example OpenAI Spec */ />
      </TextLinkButton>
      <div>
        <StyledTextarea
          dir="ltr"
          data-element-id="plugins-function-spec-textarea"
          disabled={disabled}
          placeholder={translate({
            id: "T3l2_7" /* Put your OpenAI Function Spec here... */,
          })}
          autoComplete="off"
          value={json}
          onChange={(event) => setJson(event.target.value)}
          rows={5}
        />
        <ParserOverridingErrorMessageView
          json={json}
          parser={JSON.parse}
          overridingErrorMessage={translate({
            id: "svQd1q" /* Invalid OpenAI Function Spec. Please check your JSON. */,
          })}
        />
      </div>
    </Stack>
  );
}
