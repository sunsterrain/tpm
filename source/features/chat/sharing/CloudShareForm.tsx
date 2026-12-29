import type { ChatRuntime } from "../ChatRuntimeContext.tsx";

import { Trans } from "@lingui/react";

import { getApiOrigin } from "../../../services/api/appUrls.ts";
import { BoldErrorMessage } from "../../../shared/ui/layout/BoldErrorMessage.tsx";

import { ActionButton } from "../../../shared/ui/ActionButton.tsx";
import { ShareOutlineIcon } from "../../../shared/icons/libraryIcons.ts";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface CloudShareFormProps {
  chatRuntimeContext: ChatRuntime;
  userMessage: string | null;
  hasConfirmedPublic: boolean;
  setHasConfirmedPublic: Dispatch<SetStateAction<boolean>>;
  isSharing: boolean;
  shareChat: MouseEventHandler<HTMLButtonElement>;
}

export function CloudShareForm({
  chatRuntimeContext,
  userMessage,
  hasConfirmedPublic,
  setHasConfirmedPublic,
  isSharing,
  shareChat,
}: CloudShareFormProps) {
  return (
    <div>
      <p className="my-2 text-lg">
        <b>
          <Trans
            id=" Share to <0>Cloud</0>"
            components={{
              0: <span className="font-semibold text-blue-500" />,
            }}
          />
        </b>
      </p>
      <ul className="ps-4 list-disc">
        <li className="my-2">
          <Trans
            id="This will <0>upload</0> your chat conversation to <1>{0}</1> and become <2>publicly accessible</2> for anyone on the internet."
            values={{
              0:
                getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL)
                  .replace("http://", "")
                  .replace("https://", "") || window.location.host,
            }}
            components={{
              0: <b />,
              1: <b />,
              2: <b />,
            }}
          />
        </li>
        <li className="my-2">
          <Trans
            id="If your chat contains an <0>uploaded document</0> or a custom <1>AI agent</1>, those will also become publicly available."
            components={{
              0: <b />,
              1: <b />,
            }}
          />
        </li>
        <li className="my-2">
          <Trans
            id="The shared chat only contains the messages <0>at the time it was created</0>. Future messages are not synced automatically. You can share a chat multiple times and have different links each time."
            components={{
              0: <b />,
            }}
          />
        </li>
      </ul>
      {userMessage && <BoldErrorMessage>{userMessage}</BoldErrorMessage>}
      <div className="flex items-center justify-center">
        <label className="flex items-center justify-start gap-2">
          <input
            data-element-id="cloud-share-understand-checkbox"
            type="checkbox"
            checked={hasConfirmedPublic}
            onChange={() => setHasConfirmedPublic(!hasConfirmedPublic)}
          />
          <span>
            <Trans id="I understand my chat will be made public" />
          </span>
        </label>
      </div>
      <div className="my-4 text-center">
        <ActionButton
          icon={<ShareOutlineIcon className="w-4 h-4" />}
          data-element-id="cloud-share-create-button"
          disabled={isSharing || !hasConfirmedPublic}
          onClick={shareChat}
          className="space-x-1"
        >
          <Trans id="Share Now" />
        </ActionButton>
      </div>
    </div>
  );
}
