import { Stack } from "../../shared/ui/Stack.jsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.jsx";
import { Trans } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { FunctionJsonView } from "./PluginFunctionsElements.jsx";

export function PluginFunctionOutputField({ outputType, setOutputType, disabled, options }) {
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
        <Stack space="2" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
