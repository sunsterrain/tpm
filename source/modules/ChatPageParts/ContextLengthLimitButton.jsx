import { useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ContextLengthLimitButton({ skippedMessagesCount, model }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Stack px="4" textAlign="end" mt="6">
      <Button
        data-element-id="context-length-limit-button"
        onClick={() => setIsOpen(true)}
        scale="xs"
        tone="captionGray"
        underlineOnHover
        className="italic text-end"
      >
        <Trans id="OI8spO" /* Context length limit reached */ />
      </Button>
      <AppDialog
        data-element-id="context-length-limit-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <Stack textSize="xl" weight="bold" textAlign="center" mb="4">
          {"🧠 "}
          <Trans id="HQF-Mf" /* Context Length Limit */ />
        </Stack>
        <Stack space="2">
          <div>
            <Trans
              id="sTxGM6"
              /* You have reached the context length limit of the <0>{model}</0> model for this chat. */ values={{
                model,
              }}
              components={{
                0: <b />,
              }}
            />
          </div>
          <div>
            <Trans
              id="G4U6ac" /* You can still continue to chat, but the model will start to forget the old messages. */
            />
          </div>
          <div>
            <b>
              <Trans
                id="BmbkK_"
                /* The first {skippedMessagesCount} messages are forgotten. */ values={{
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
