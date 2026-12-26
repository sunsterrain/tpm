import { AgentPinIconButton } from "./AgentTitleAndPinElements.jsx";
import { AgentAvatarFrame } from "./AgentTitleAndPinElements.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Row } from "../../../shared/ui/Row.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { GradientMagicWandIcon } from "../../../shared/icons/GradientMagicWandIcon.jsx";
import { AgentHeaderTitle } from "./AgentHeaderElements.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { PinFilledIcon } from "../../../shared/icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { StatusDot } from "../../../shared/ui/StatusDot.jsx";
import { Trans } from "@lingui/react";

export function AgentTitleAndPin({
  avatarURL,
  agentTitle,
  _,
  setPinned,
  pinned,
  isExistingCharacter,
}) {
  return (
    <Row gap="2">
      <AgentAvatarFrame hasAvatar={avatarURL}>
        {avatarURL ? (
          <ResolvedImageAndCharacterAvatar
            character={{
              avatarURL,
            }}
            size="medium"
          />
        ) : (
          <GradientMagicWandIcon />
        )}
      </AgentAvatarFrame>
      <div>
        <AgentHeaderTitle>
          <Text truncate>
            {agentTitle ||
              _({
                id: "ObO4w4" /* New AI agent */,
              })}
          </Text>
          <AgentPinIconButton
            data-element-id="agents-editor-pin-button"
            onClick={() => setPinned(!pinned)}
            {...tooltip(
              pinned
                ? _({
                    id: "Vl0t8k" /* Unpin this AI agent on the main page */,
                  })
                : _({
                    id: "NGcwCb" /* Pin this AI agent on the main page */,
                  }),
            )}
            pinned={pinned}
          >
            {pinned ? (
              <PinFilledIcon size="4" tone="blue-500" />
            ) : (
              <PinOutlineIcon size="4" tone="gray-400" />
            )}
          </AgentPinIconButton>
        </AgentHeaderTitle>
        <InlineRow gap="1" scale="xs" tone="gray">
          {isExistingCharacter ? (
            <>
              <StatusDot tone="success" />
              <Trans id="Opr5hc" /* In-use */ />
            </>
          ) : (
            <>
              <StatusDot tone="idle" />
              <Trans id="eneWvv" /* Draft */ />
            </>
          )}
        </InlineRow>
      </div>
    </Row>
  );
}
