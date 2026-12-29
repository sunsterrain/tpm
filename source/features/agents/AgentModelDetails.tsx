import type { Model, Translate } from "../../shared/types"; import { NoneText } from "./ui/NoneText.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { LabeledText } from "./ui/LabeledText.tsx";
import { Trans } from "@lingui/react";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { ModelParametersEditor } from "../models/ModelParametersEditor.tsx";
import { parameterGroups } from "../models/modelDefaults.ts";
import type { Agent } from "../../shared/types";

interface AgentModelDetailsProps {
  character: Agent;
  allModels: Model[];
  _: Translate;
}

/** The model of the agent and its parameters. */
export function AgentModelDetails({ character, allModels, _ }: AgentModelDetailsProps) {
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
          <Box padding="4" sideLine="startThick" line="dark zinc-600">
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
