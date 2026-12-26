import { Box } from "../../shared/ui/Box.jsx";
import { AgentActionButton } from "./AgentActionButton.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.jsx";
import { LockFilledIcon } from "../../shared/icons/LockFilledIcon.jsx";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.jsx";

import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";

import { GrayPillButton } from "../../shared/ui/buttons/GrayPillButton.jsx";
import {
  AgentCardDescription,
  AgentCardTitleRow,
  CloneRow,
  OneAiCharacterBlockSection,
  PremiumAgentNotice,
} from "./StaticCategoryNavigationElements.jsx";

/** One agent in the library: picture, title, description and what can be done with it. */
export function AgentCard({
  character,
  canEdit,
  canUsePremiumAgents,
  onEdit,
  onClone,
  onShare,
  onChat,
  children,
}) {
  const isOwnAgent = character.type !== "org-system" && character.type !== "system";
  const isEditable = canEdit && isOwnAgent;
  return (
    <OneAiCharacterBlockSection
      data-element-id="one-ai-character-block"
      data-element-key={character.id}
      onClick={() => {
        if (isEditable) onEdit(character);
      }}
      cursor={isEditable ? "pointer" : "default"}
    >
      <PremiumAgentNotice>
        <Stack shrinkNone>
          <ResolvedImageAndCharacterAvatar character={character} size="medium" />
        </Stack>
        <Column align="start" justify="start" gap="1">
          <AgentCardTitleRow>
            <Box lineClamp="1" className="[unicode-bidi:plaintext]">
              {character.title}
            </Box>
            {character.premium && !canUsePremiumAgents ? (
              <Text
                {...tooltip(
                  i18n._({
                    id: "gmIkCC" /* This is a premium agent. Please buy a license to chat with it. */,
                  }),
                )}
                tone="warning"
                ms="auto"
              >
                <LockFilledIcon size="4" noShrink />
              </Text>
            ) : null}
          </AgentCardTitleRow>
          <AgentCardDescription>{character.description}</AgentCardDescription>
        </Column>
      </PremiumAgentNotice>
      <CloneRow>
        {canEdit ? (
          <Row
            data-element-id="agents-card-actions-panel"
            data-element-key={character.id}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            {character.type !== "org-system" ? (
              <AgentCardActions
                character={character}
                onEdit={onEdit}
                onClone={onClone}
                onShare={onShare}
              />
            ) : null}
            {children}
          </Row>
        ) : null}
        <GrayPillButton
          data-element-id="chat-with-agent-button"
          onClick={() => onChat(character)}
          style={{ boxShadow: "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px" }}
        >
          <Trans id="Qy8_Ab" /* Chat now */ />
        </GrayPillButton>
      </CloneRow>
    </OneAiCharacterBlockSection>
  );
}

function AgentCardActions({ character, onEdit, onClone, onShare }) {
  const isSystemAgent = character.type === "system";
  return (
    <>
      <AgentActionButton
        icon={CopyIcon}
        tooltipContent={i18n._({ id: "9UQ730" /* Clone */ })}
        onClick={() => onClone(character)}
      />
      <AgentActionButton
        disabled={isSystemAgent}
        disabledContent={i18n._({
          id: "EqTwmj" /* You cannot edit the system AI agents. Please clone them to make changes. */,
        })}
        icon={EditPencilIcon}
        tooltipContent={i18n._({ id: "ePK91l" /* Edit */ })}
        onClick={() => onEdit(character)}
      />
      <AgentActionButton
        disabled={isSystemAgent}
        disabledContent={i18n._({
          id: "kgSpG5" /* You cannot share the system AI agents. Please clone them to share. */,
        })}
        icon={ShareNodesIcon}
        tooltipContent={i18n._({ id: "Z8lGw6" /* Share */ })}
        onClick={() => onShare(character)}
      />
    </>
  );
}
