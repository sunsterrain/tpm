import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Row } from "../../../shared/ui/Row.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { GradientMagicWandIcon } from "../../../shared/icons/GradientMagicWandIcon.jsx";
import { AgentHeaderTitle } from "./AgentHeaderElements.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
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
      <CenteredRow
        rounded="md"
        bordered
        box="10"
        className={
          avatarURL
            ? "border-gray-200 dark:border-zinc-700"
            : "border-dashed border-gray-400 dark:border-zinc-600"
        }
      >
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
      </CenteredRow>
      <div>
        <AgentHeaderTitle>
          <Text truncate>
            {agentTitle ||
              _({
                id: "ObO4w4" /* New AI agent */,
              })}
          </Text>
          <IconButton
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
            rounded="sm"
            transition="all"
            padding="icon"
            className={joinClassNames(
              pinned
                ? "hover:bg-blue-50 dark:hover:bg-blue-700/40"
                : "hover:bg-gray-100 dark:hover:bg-gray-800/80",
            )}
          >
            {pinned ? (
              <PinFilledIcon className="text-blue-500 h-4 w-4" />
            ) : (
              <PinOutlineIcon className="text-gray-400 h-4 w-4" />
            )}
          </IconButton>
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
