import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import {
  ContextLengthLimitButtonFrame,
  ContextLengthLimitSection,
} from "./ContextLengthLimitButtonElements.tsx";

export function ContextLengthLimitButton({
  skippedMessagesCount,
  model,
}: {
  skippedMessagesCount: number;
  model: string | null | undefined;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Stack px="4" textAlign="end" mt="6">
      <ContextLengthLimitButtonFrame
        data-element-id="context-length-limit-button"
        onClick={() => setIsOpen(true)}
      >
        <Trans id="OI8spO" /* Context length limit reached */ />
      </ContextLengthLimitButtonFrame>
      <AppDialog data-element-id="context-length-limit-dialog" open={isOpen} setOpen={setIsOpen}>
        <ContextLengthLimitSection>
          {"🧠 "}
          <Trans id="HQF-Mf" /* Context Length Limit */ />
        </ContextLengthLimitSection>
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
