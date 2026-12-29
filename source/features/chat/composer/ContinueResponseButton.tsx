import { Box } from "../../../shared/ui/Box.tsx";
import { ContinueChatButton } from "../ui/ContinueChatButton.tsx";
import * as Lodash from "lodash";
import { Trans } from "@lingui/react";
import type { Message } from "../../../shared/types";

interface ContinueResponseButtonProps {
  ensureReadyToSend: () => any;
  ensureLicensedFeatures: () => any;
  lastMessage: Message;
  appendReplyAndSubmit: (value: {
    inlineCharacterInfo?: any;
    role: string;
    content: { type: string; text: string }[];
  }) => void;
  loading: boolean;
}

/** Continues a reply that stopped before it was finished. */
export function ContinueResponseButton({
  ensureReadyToSend,
  ensureLicensedFeatures,
  lastMessage,
  appendReplyAndSubmit,
  loading,
}: ContinueResponseButtonProps) {
  return (
    <Box ps="14" pe="4">
      <ContinueChatButton
        data-element-id="chat-continue-cutoff-button"
        theme="slate"
        size="size10"
        onClick={() => {
          if (!ensureReadyToSend() || !ensureLicensedFeatures()) return;
          const inlineCharacterInfo = lastMessage.inlineCharacterInfo;
          appendReplyAndSubmit({
            role: "user",
            content: [
              {
                type: "text",
                text: "Continue",
              },
            ],
            ...(inlineCharacterInfo
              ? {
                  inlineCharacterInfo: Lodash.default.pick(inlineCharacterInfo, ["id", "title"]),
                }
              : {}),
          });
        }}
        type="submit"
        disabled={loading}
      >
        {"→ "}
        <span>
          <Trans id="xGVfLh" /* Continue */ />
        </span>
      </ContinueChatButton>
    </Box>
  );
}
