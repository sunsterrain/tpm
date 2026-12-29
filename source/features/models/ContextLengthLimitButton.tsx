import { Button } from "../../shared/ui/Button.tsx";
import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

export function ContextLengthLimitButton({
  skippedMessagesCount,
  model,
}: {
  skippedMessagesCount: number;
  model: string | null | undefined;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="px-4 text-end mt-6">
      <Button
        className="text-xs text-gray-500 hover:underline italic text-end"
        data-element-id="context-length-limit-button"
        onClick={() => setIsOpen(true)}
      >
        <Trans id="Context length limit reached" />
      </Button>
      <AppDialog data-element-id="context-length-limit-dialog" open={isOpen} setOpen={setIsOpen}>
        <div className="text-xl font-bold text-center mb-4">
          {"🧠 "}
          <Trans id="Context Length Limit" />
        </div>
        <div className="space-y-2">
          <div>
            <Trans
              id="You have reached the context length limit of the <0>{model}</0> model for this chat."
              values={{
                model,
              }}
              components={{
                0: <b />,
              }}
            />
          </div>
          <div>
            <Trans id="You can still continue to chat, but the model will start to forget the old messages." />
          </div>
          <div>
            <b>
              <Trans
                id="The first {skippedMessagesCount} messages are forgotten."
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
