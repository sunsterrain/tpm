import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
export function ContextLengthLimitButtonView({ skippedMessagesCount, model }) {
  let [s, a] = React.useState(false);
  return (
    <div className="px-4 text-end mt-6">
      <button
        data-element-id="context-length-limit-button"
        onClick={() => a(true)}
        className="text-gray-500 text-xs italic text-end hover:underline"
      >
        <Trans id="OI8spO" />
      </button>
      <AppDialog
        data-element-id="context-length-limit-dialog"
        open={s}
        setOpen={a}
      >
        <div className="text-xl font-bold text-center mb-4">
          {"🧠 "}
          <Trans id="HQF-Mf" />
        </div>
        <div className="space-y-2">
          <div>
            <Trans
              id="sTxGM6"
              values={{
                model,
              }}
              components={{
                0: <b />,
              }}
            />
          </div>
          <div>
            <Trans id="G4U6ac" />
          </div>
          <div>
            <b>
              <Trans
                id="BmbkK_"
                values={{
                  skippedMessagesCount,
                }}
              />
            </b>
          </div>
        </div>
      </AppDialog>
    </div>
  );
}
