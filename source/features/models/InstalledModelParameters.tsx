import { ModelParameterOverrides } from "./ModelParameterOverrides.tsx";
import { useModelsSettings } from "./modelPreferences.ts";
import type { Model } from "../../shared/types";

/** The parameter overrides saved for one installed model. */
export function InstalledModelParameters({ modelInfo }: { modelInfo?: Model }) {
  const id = modelInfo!.id;
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const modelSettings = modelsSettings?.[id];
  return (
    <ModelParameterOverrides
      modelInfo={modelInfo}
      modelSettings={modelSettings}
      onUpdate={(event) => {
        setModelsSettings((previousModelsSettings) => ({
          ...previousModelsSettings,
          [id]: {
            ...previousModelsSettings?.[id],
            ...event,
          },
        }));
      }}
      key={id}
    />
  );
}
