import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { Trans } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";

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
    <div className="space-y-2">
      <FieldHeading
        label={<Trans id="Output Options" />}
        hint={
          <Trans id="By default, the function's output will be given to the AI and then the AI will decide how to respond to the user. You can change this behavior by selecting another output option below." />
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
        <div className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
          <p>
            <Trans id="Return an object with a content array. Text blocks go to the AI, and embedded resources are saved as chat attachments." />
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
            <Trans id="For binary files, use resource.blob with base64 data instead of resource.text, and set the file's MIME type." />
          </p>
        </div>
      ) : null}
    </div>
  );
}

function FunctionJsonView(props: ComponentProps<"pre">) {
  return (
    <pre
      className="text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10 text-xs rounded-xl p-3 font-mono overflow-x-auto whitespace-pre"
      {...props}
    />
  );
}
