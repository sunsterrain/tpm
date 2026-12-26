import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { i18n } from "@lingui/core";
import { AgentMemoriesPopover } from "./AgentMemoriesPopover.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import {
  CharacterWarningMark,
  CurrentCharacterDescriptionText,
  CurrentCharacterDetailsButton,
  CurrentCharacterHeader,
} from "./CurrentCharacterElements.jsx";

/** One line with the current agent, which opens its details. */
export function CompactCurrentCharacter({
  character,
  assignedPlugins,
  memories,
  contentWidth,
  onOpenDetails,
}) {
  const hasUnavailablePlugins = assignedPlugins.some(({ available }) => !available);
  const unavailableMessage = i18n._({
    id: "wNkqsH" /* Some assigned plugins aren't available. Open the details to see why. */,
  });
  return (
    <CurrentCharacterHeader
      data-element-id="current-character"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <CurrentCharacterDetailsButton
        role="button"
        tabIndex={0}
        data-element-id="current-character-details-button"
        data-tooltip-id={hasUnavailablePlugins ? "global" : undefined}
        data-tooltip-content={hasUnavailablePlugins ? unavailableMessage : undefined}
        onClick={onOpenDetails}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpenDetails?.();
          }
        }}
      >
        <ResolvedImageAndCharacterAvatar character={character} size="size10" />
        <Text minZero>
          <TruncatedTitle block scale="base">
            {character.title}
          </TruncatedTitle>
          {character.description ? (
            <CurrentCharacterDescriptionText data-element-id="current-character-description">
              {character.description}
            </CurrentCharacterDescriptionText>
          ) : null}
        </Text>
        {hasUnavailablePlugins ? (
          <CharacterWarningMark role="img" aria-label={unavailableMessage}>
            <SmallWarningTriangleIcon className="h-4 w-4" aria-hidden="true" />
          </CharacterWarningMark>
        ) : null}
      </CurrentCharacterDetailsButton>
      {memories.length > 0 ? <AgentMemoriesPopover memories={memories} /> : null}
    </CurrentCharacterHeader>
  );
}
