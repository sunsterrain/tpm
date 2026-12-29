import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { MutedText } from "../../../../shared/ui/MutedText.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { PluginFunctions } from "../../PluginFunctions.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";
import { createNewFunction } from "../../pluginDefinitions.ts";
import { PlusIcon } from "../../../../shared/icons/PlusIcon.tsx";
import type { PluginFunction } from "../../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginFunctionsSectionProps {
  getPluginFunctions: Record<string, any>[];
  loading: boolean;
  readOnly: boolean | undefined;
  additionalVariables: any[];
  links: any;
  runTestHttpAction: (
    httpActionToTest: { url: string; method: any },
    testVariables: Record<string, any>,
  ) => void;
  pluginFunctionID: string;
  pluginFunctions: PluginFunction[];
  setDraftFunctions: Dispatch<SetStateAction<PluginFunction[]>>;
  setPluginFunctionID: (id: string) => void;
}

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
  setDraftFunctions,
  setPluginFunctionID,
}: PluginFunctionsSectionProps) {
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
              disabled={(loading || readOnly)!}
              availableVariables={additionalVariables}
              links={links}
              runTestHttpAction={runTestHttpAction}
              defaultExpanded={pluginFunction.id === pluginFunctionID}
              onChange={(event: any) => {
                if (
                  pluginFunction.id !== "LEGACY_DEFAULT_FUNCTION" ||
                  pluginFunctions.find(
                    (pluginFunction) => pluginFunction.id === "LEGACY_DEFAULT_FUNCTION",
                  )
                ) {
                  setDraftFunctions((previousPluginFunctions) =>
                    previousPluginFunctions.map((existingItem) =>
                      existingItem.id === event.id ? event : existingItem,
                    ),
                  );
                } else {
                  setDraftFunctions((previousPluginFunctions) => [
                    ...previousPluginFunctions,
                    event,
                  ]);
                }
              }}
              onDelete={() => {
                setDraftFunctions((previousPluginFunctions) =>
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
          icon={<PlusIcon size="4" />}
          data-element-id="plugins-editor-add-function-button"
          type="button"
          onClick={() => {
            const newFunction = createNewFunction();
            setPluginFunctionID(newFunction.id);
            setDraftFunctions((previousPluginFunctions): any => [
              ...previousPluginFunctions,
              newFunction,
            ]);
          }}
          layout="inlineRow"
          gap="1.5"
          variant="textLink"
          disabled={loading || readOnly}
        >
          <Trans id="BNsYjM" /* Add new function */ />
        </Button>
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
