import { Highlight } from "../Plugins.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { PillButton } from "../components/buttons/PrimaryButtons.jsx";
export function PluginsShareJsonCopyButtonView({ plugin }) {
  let { _: _ } = useLingui(),
    [state, setState] = React.useState(!1),
    callback = () => {
      let { system, org, isServerPlugin, deletedAt, syncedAt, ...value } =
        plugin;
      return JSON.stringify(value, null, 4);
    };
  return plugin ? (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="zTGSja" />
      </div>
      <div className="text-center space-x-2">
        <PillButton
          data-element-id="plugins-share-json-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(callback());
            setState(!0);
            setTimeout(() => {
              setState(!1);
            }, 2e3);
          }}
        >
          {_(
            state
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
      </div>
      <Highlight.U language="json">{callback()}</Highlight.U>
    </div>
  ) : null;
}
