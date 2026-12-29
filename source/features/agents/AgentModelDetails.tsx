import type { Model, Translate, Agent } from "../../shared/types";
import { NoneText } from "./ui/NoneText.tsx";

import { LabeledText } from "./ui/LabeledText.tsx";
import { Trans } from "@lingui/react";

import { ModelParametersEditor } from "../models/ModelParametersEditor.tsx";
import { parameterGroups } from "../models/modelDefaults.ts";

interface AgentModelDetailsProps {
  character: Agent;
  allModels: Model[];
  translate: Translate;
}

/** The model of the agent and its parameters. */
export function AgentModelDetails({ character, allModels, translate }: AgentModelDetailsProps) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      <LabeledText label={<Trans id="Model:" />}>
        {character.isEnforceDefaultModel && character?.defaultModel ? (
          allModels.find((model) => model.id === character.defaultModel)?.title ||
          translate("A custom model")
        ) : (
          <NoneText />
        )}
      </LabeledText>
      <div>
        <label className="text-base font-semibold">
          <Trans id="Model parameters:" />
        </label>
        {character.isEnforceDefaultModel && character.isEnforceModelParameters ? (
          <div className="p-4 border-s-2 dark:border-zinc-600">
            <ModelParametersEditor
              modelParameters={character?.modelParameters}
              supportedParameters={parameterGroups.global}
              allowCustomParams={true}
              readOnly={true}
            />
          </div>
        ) : (
          <div className="text-gray-500 whitespace-pre-line italic">
            <Trans id="None" />
          </div>
        )}
      </div>
    </div>
  );
}
