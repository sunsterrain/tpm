import "../Plugins.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { PillButton } from "../components/ui/PillButton.jsx";
import { Highlight as SharedHighlight } from "../Highlight.jsx";
export function PluginsShareJsonCopyButton({ plugin }) {
  const { _ } = useLingui();
  const [isCopied, setIsCopied] = useState(false);
  const getRestJSON = () => {
    const { system, org, isServerPlugin, deletedAt, syncedAt, ...rest } =
      plugin;
    return JSON.stringify(rest, null, 4);
  };
  if (plugin) {
    return (
      <div>
        <Stack textAlign="center" weight="semibold" my="5">
          <Trans id="zTGSja" /* Here is your plugin in JSON: */ />
        </Stack>
        <Stack textAlign="center" spaceX="2">
          <PillButton
            data-element-id="plugins-share-json-copy-button"
            onClick={() => {
              navigator.clipboard.writeText(getRestJSON());
              setIsCopied(true);
              setTimeout(() => {
                setIsCopied(false);
              }, 2e3);
            }}
          >
            {_(
              isCopied
                ? {
                    id: "PiH3UR" /* Copied! */,
                  }
                : {
                    id: "EXTouI" /* Copy Content */,
                  },
            )}
          </PillButton>
          <PillButton
            data-element-id="plugins-share-json-download-button"
            onClick={() => {
              const element = window.document.createElement("a");
              element.setAttribute(
                "href",
                "data:application/json;charset=utf-8," +
                  encodeURIComponent(getRestJSON()),
              );
              element.setAttribute("download", `plugin-${plugin.uuid}.json`);
              element.click();
            }}
          >
            <Trans id="egdeNe" /* Download .json */ />
          </PillButton>
        </Stack>
        <SharedHighlight language="json">{getRestJSON()}</SharedHighlight>
      </div>
    );
  }
  return null;
}
