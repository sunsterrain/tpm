import type { Translate } from "../../../shared/types";
import { AgentPinIconButton } from "./AgentTitleAndPinElements.tsx";
import { AgentAvatarFrame } from "./AgentTitleAndPinElements.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Row } from "../../../shared/ui/Row.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { GradientMagicWandIcon } from "../../../shared/icons/GradientMagicWandIcon.tsx";
import { AgentHeaderTitle } from "./AgentHeaderElements.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { PinFilledIcon } from "../../../shared/icons/PinFilledIcon.tsx";
import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { StatusDot } from "../../../shared/ui/StatusDot.tsx";
import { Trans } from "@lingui/react";
import type { Dispatch, SetStateAction } from "react";

interface AgentTitleAndPinProps {
  avatarURL: string;
  agentTitle: string;
  _: Translate;
  setPinned: Dispatch<SetStateAction<boolean>>;
  pinned: boolean;
  isExistingCharacter: boolean;
}

export function AgentTitleAndPin({
  avatarURL,
  agentTitle,
  _,
  setPinned,
  pinned,
  isExistingCharacter,
}: AgentTitleAndPinProps) {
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
