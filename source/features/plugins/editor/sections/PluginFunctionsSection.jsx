import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.jsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.jsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.jsx";
import { MutedText } from "../../../../shared/ui/MutedText.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { PluginFunctions } from "../../PluginFunctions.jsx";
import { Button } from "../../../../shared/ui/Button.jsx";
import { createNewFunction } from "../../pluginDefinitions.js";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { LINK_BUTTON_CLASS } from "../../../../shared/ui/AccountFormStyles.js";
import { PlusIcon } from "../../../../shared/icons/PlusIcon.jsx";

/** The functions the AI can call. */
export function PluginFunctionsSection({
  getPluginFunctions,
  loading,
  readOnly,
  additionalVariables,
  links,
  runTestHttpAction,
  pluginFunctionID,
  pluginFunctions,
  setPluginFunctions,
  setPluginFunctionID,
}) {
  return (
    <PluginsEditorSectionItem data-element-key="functions">
      <SettingsSectionSummary title={<Trans id="xbRJgw" /* Plugin functions */ />}>
        <Trans
          id="EXq5NQ"
          /* {0} functions */ values={{
            0: getPluginFunctions.length,
          }}
        />
      </SettingsSectionSummary>
      <IndentedFormSection>
        <MutedText>
          <Trans
            id="2xo_Qy" /* Define the functions of this plugin. This can be a JavaScript code, HTTP request, or an MC... */
          />
        </MutedText>
        <Stack space="4">
          {getPluginFunctions.map((pluginFunction) => (
            <PluginFunctions
              pluginFunction={pluginFunction}
              disabled={loading || readOnly}
              availableVariables={additionalVariables}
              links={links}
              runTestHttpAction={runTestHttpAction}
              defaultExpanded={pluginFunction.id === pluginFunctionID}
              onChange={(event) => {
                if (
                  pluginFunction.id !== "LEGACY_DEFAULT_FUNCTION" ||
                  pluginFunctions.find(
                    (pluginFunction) => pluginFunction.id === "LEGACY_DEFAULT_FUNCTION",
                  )
                ) {
                  setPluginFunctions((previousPluginFunctions) =>
                    previousPluginFunctions.map((existingItem) =>
                      existingItem.id === event.id ? event : existingItem,
                    ),
                  );
                } else {
                  setPluginFunctions((previousPluginFunctions) => [
                    ...previousPluginFunctions,
                    event,
                  ]);
                }
              }}
              onDelete={() => {
                setPluginFunctions((previousPluginFunctions) =>
                  previousPluginFunctions.filter(
                    (candidateFunction) => candidateFunction.id !== pluginFunction.id,
                  ),
                );
              }}
              showDeleteButton={getPluginFunctions.length > 1 && !readOnly}
              key={pluginFunction.id}
            />
          ))}
        </Stack>
        <Button
          data-element-id="plugins-editor-add-function-button"
          type="button"
          onClick={() => {
            const newFunction = createNewFunction();
            setPluginFunctionID(newFunction.id);
            setPluginFunctions((previousPluginFunctions) => [
              ...previousPluginFunctions,
              newFunction,
            ]);
          }}
          layout="inlineRow"
          gap="1.5"
          className={joinClassNames(LINK_BUTTON_CLASS)}
          disabled={loading || readOnly}
        >
          <PlusIcon className="w-4 h-4" />
          <span>
            <Trans id="BNsYjM" /* Add new function */ />
          </span>
        </Button>
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
