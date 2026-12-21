import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { ContextLengthLimitButton } from "../components/buttons/ContextLengthLimitButton.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
export function ContextLengthLimitButtonView({ skippedMessagesCount, model }) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="px-4 text-end mt-6">
      <ContextLengthLimitButton onClick={() => setIsOpen(true)}>
        <Trans id="OI8spO" />
      </ContextLengthLimitButton>
      <AppDialog
        data-element-id="context-length-limit-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <div className="text-xl font-bold text-center mb-4">
          {"🧠 "}
          <Trans id="HQF-Mf" />
        </div>
        <Stack2>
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
        </Stack2>
      </AppDialog>
    </div>
  );
}
