import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
export function ContextLengthLimitButtonView({ skippedMessagesCount, model }) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <Stack px="4" textAlign="end" mt="6">
      <button
        data-element-id="context-length-limit-button"
        onClick={() => setIsOpen(true)}
        className="text-gray-500 text-xs italic text-end hover:underline"
      >
        <Trans id="OI8spO" />
      </button>
      <AppDialog
        data-element-id="context-length-limit-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <Stack textSize="xl" weight="bold" textAlign="center" mb="4">
          {"🧠 "}
          <Trans id="HQF-Mf" />
        </Stack>
        <Stack space="2">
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
        </Stack>
      </AppDialog>
    </Stack>
  );
}
