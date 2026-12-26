import { NoneText } from "./ui/NoneText.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { LabeledText } from "./ui/LabeledText.jsx";
import { Trans } from "@lingui/react";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { ModelParametersEditor } from "../models/ModelParametersEditor.jsx";
import { parameterGroups } from "../models/modelDefaults.ts";

/** The model of the agent and its parameters. */
export function AgentModelDetails({ character, allModels, _ }) {
  return (
    <Column pb="5" gap="5">
      <LabeledText label={<Trans id="hDkkvu" /* Model: */ />}>
        {character.isEnforceDefaultModel && character?.defaultModel ? (
          allModels.find((model) => model.id === character.defaultModel)?.title ||
          _({
            id: "hedKHR" /* A custom model */,
          })
        ) : (
          <NoneText />
        )}
      </LabeledText>
      <div>
        <FieldLabel scale="base" weight="semibold">
          <Trans id="n90Qyc" /* Model parameters: */ />
        </FieldLabel>
        {character.isEnforceDefaultModel && character.isEnforceModelParameters ? (
          <Box padding="4" sideLine="startThick" className="dark:border-zinc-600">
            <ModelParametersEditor
              modelParameters={character?.modelParameters}
              supportedParameters={parameterGroups.global}
              allowCustomParams={true}
              readOnly={true}
            />
          </Box>
        ) : (
          <Box tone="captionGray" preLine italic>
            <Trans id="EdQY6l" /* None */ />
          </Box>
        )}
      </div>
    </Column>
  );
}
