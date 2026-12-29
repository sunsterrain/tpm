import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { Trans } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { FunctionJsonView } from "./PluginFunctionsElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginFunctionOutputFieldProps {
  outputType: "respond_to_ai" | "render_markdown" | "render_html" | "cards" | "content_blocks";
  setOutputType: Dispatch<SetStateAction<string>>;
  disabled: boolean;
  options: { value: string; label: string }[];
}

export function PluginFunctionOutputField({
  outputType,
  setOutputType,
  disabled,
  options,
}: PluginFunctionOutputFieldProps) {
  return (
    <Stack space="2">
      <FieldHeading
        label={<Trans id="2o7xcf" /* Output Options */ />}
        hint={
          <Trans
            id="DOSz5a" /* By default, the function's output will be given to the AI and then the AI will decide how... */
          />
        }
      />
      <PrefixedSelect
        data-element-id="plugins-function-output-type-select"
        value={outputType}
        onChange={(event) => {
          setOutputType(event.target.value);
        }}
        disabled={disabled}
        options={options}
      />
      {outputType === "content_blocks" ? (
        <Stack space="2" tone="body" textSize="sm">
          <p>
            <Trans
              id="LXUKVZ" /* Return an object with a content array. Text blocks go to the AI, and embedded resources ar... */
            />
          </p>
          <FunctionJsonView>
            {JSON.stringify(
              {
                content: [
                  {
                    type: "text",
                    text: "Created notes.txt",
                  },
                  {
                    type: "resource",
                    resource: {
                      uri: "file:///notes.txt",
                      mimeType: "text/plain",
                      text: "Hello world",
                    },
                  },
                ],
              },
              null,
              2,
            )}
          </FunctionJsonView>
          <p>
            <Trans
              id="j7Wtd3" /* For binary files, use resource.blob with base64 data instead of resource.text, and set the... */
            />
          </p>
        </Stack>
      ) : null}
    </Stack>
  );
}
