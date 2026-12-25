import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";
import { List } from "../../../shared/ui/List.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { getApiOrigin } from "../../../services/api/appUrls.js";
import { BoldErrorMessage } from "../../../shared/ui/layout/BoldErrorMessage.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";
import { ActionButton } from "../../../shared/ui/ActionButton.jsx";
import { ShareOutlineIcon } from "../../../shared/icons/ShareOutlineIcon.jsx";

export function CloudShareForm({
  chatRuntimeContext,
  userMessage,
  hasConfirmedPublic,
  setHasConfirmedPublic,
  isSharing,
  shareChat,
}) {
  return (
    <div>
      <Paragraph my="2" scale="lg">
        <b>
          <Trans
            id="iUoYrq"
            /* Share to <0>Cloud</0> */ components={{
              0: <Text weight="semibold" tone="accentLight" />,
            }}
          />
        </b>
      </Paragraph>
      <List ps="4" marker="disc">
        <Stack as="li" my="2">
          <Trans
            id="tAhtTZ"
            /* This will <0>upload</0> your chat conversation to <1>{0}</1> and become <2>publicly access... */ values={{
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
        </Stack>
        <Stack as="li" my="2">
          <Trans
            id="N1FnFw"
            /* If your chat contains an <0>uploaded document</0> or a custom <1>AI agent</1>, those will... */ components={{
              0: <b />,
              1: <b />,
            }}
          />
        </Stack>
        <Stack as="li" my="2">
          <Trans
            id="WQEjxZ"
            /* The shared chat only contains the messages <0>at the time it was created</0>. Future messa... */ components={{
              0: <b />,
            }}
          />
        </Stack>
      </List>
      {userMessage && <BoldErrorMessage>{userMessage}</BoldErrorMessage>}
      <CenteredRow>
        <FieldLabel layout="rowStart" gap="2">
          <input
            data-element-id="cloud-share-understand-checkbox"
            type="checkbox"
            checked={hasConfirmedPublic}
            onChange={() => setHasConfirmedPublic(!hasConfirmedPublic)}
          />
          <span>
            <Trans id="ow9Olb" /* I understand my chat will be made public */ />
          </span>
        </FieldLabel>
      </CenteredRow>
      <Stack my="4" textAlign="center">
        <ActionButton
          data-element-id="cloud-share-create-button"
          disabled={isSharing || !hasConfirmedPublic}
          onClick={shareChat}
          gap="space1"
        >
          <ShareOutlineIcon className="w-4 h-4" />
          <span>
            <Trans id="QxxWAu" /* Share Now */ />
          </span>
        </ActionButton>
      </Stack>
    </div>
  );
}
