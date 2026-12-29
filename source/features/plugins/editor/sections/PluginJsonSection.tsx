import { PluginJsonEditor } from "../../PluginJsonEditor.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginJsonSectionProps {
  pluginJSON: string;
  setPluginJSON: Dispatch<SetStateAction<string>>;
  error: boolean;
  setError: (value: string | boolean) => void;
  extraHTTPActionVariables: any[];
  runTestHttpAction: (
    httpActionToTest: { url: string; method: any },
    testVariables: Record<string, any>,
  ) => void;
}

/** Edits the whole plugin as JSON. */
export function PluginJsonSection({
  pluginJSON,
  setPluginJSON,
  error,
  setError,
  extraHTTPActionVariables,
  runTestHttpAction,
}: PluginJsonSectionProps) {
  return (
    <PluginJsonEditor
      json={pluginJSON}
      setValue={setPluginJSON}
      error={error}
      setError={setError}
      extraHTTPActionVariables={extraHTTPActionVariables}
      testFunction={runTestHttpAction}
    />
  );
}
