import { PluginsJsonDocsLink } from "../../PluginsJsonDocsLink.jsx";

/** Edits the whole plugin as JSON. */
export function PluginJsonSection({
  pluginJSON,
  setPluginJSON,
  error,
  setError,
  extraHTTPActionVariables,
  runTestHttpAction,
}) {
  return (
    <PluginsJsonDocsLink
      json={pluginJSON}
      setValue={setPluginJSON}
      error={error}
      setError={setError}
      extraHTTPActionVariables={extraHTTPActionVariables}
      testFunction={runTestHttpAction}
    />
  );
}
