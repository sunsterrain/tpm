import { JsonExportView } from "../chat/conversation/JsonExportView.tsx";
import { Trans } from "@lingui/react";
import type { Plugin } from "../../shared/types";

export function PluginJsonExport({ plugin }: { plugin: Plugin }) {
  const getRestJSON = () => {
    const { system, org, isServerPlugin, deletedAt, syncedAt, ...rest } = plugin;
    return JSON.stringify(rest, null, 4);
  };
  if (plugin) {
    return (
      <JsonExportView
        title={<Trans id="zTGSja" /* Here is your plugin in JSON: */ />}
        elementIdPrefix="plugins-share-json"
        getText={getRestJSON}
        fileName={`plugin-${plugin.uuid}.json`}
      />
    );
  }
  return null;
}
