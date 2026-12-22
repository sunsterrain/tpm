import "../Plugins.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { PillButton } from "../components/ui/PillButton.jsx";
import { Highlight as SharedHighlight } from "../Highlight.jsx";
export function PluginsShareJsonCopyButtonView({ plugin }) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    callback = () => {
      let { system, org, isServerPlugin, deletedAt, syncedAt, ...value } =
        plugin;
      return JSON.stringify(value, null, 4);
    };
  return plugin ? (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="zTGSja" />
      </Stack>
      <Stack textAlign="center" spaceX="2">
        <PillButton
          data-element-id="plugins-share-json-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(callback());
            setFlag(true);
            setTimeout(() => {
              setFlag(false);
            }, 2e3);
          }}
        >
          {_(
            flag
              ? {
                  id: "PiH3UR",
                }
              : {
                  id: "EXTouI",
                },
          )}
        </PillButton>
        <PillButton
          data-element-id="plugins-share-json-download-button"
          onClick={() => {
            let element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:application/json;charset=utf-8," +
                encodeURIComponent(callback()),
            );
            element.setAttribute("download", `plugin-${plugin.uuid}.json`);
            element.click();
          }}
        >
          <Trans id="egdeNe" />
        </PillButton>
      </Stack>
      <SharedHighlight language="json">{callback()}</SharedHighlight>
    </div>
  ) : null;
}
