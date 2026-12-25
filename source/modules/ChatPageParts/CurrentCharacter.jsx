import { HistoryRefreshIcon } from "../icons/HistoryRefreshIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { DisconnectedPlugIcon } from "../icons/DisconnectedPlugIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { PuzzlePieceIcon } from "../icons/PuzzlePieceIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { useId } from "react";
import {
  smallLabelClasses,
  SpeakerWavesIcon,
  DashedChatIcon,
  iconButtonClasses,
  SwapArrowsIcon,
} from "../ChatPage.jsx";
import { LockIcon } from "../ProviderSettings.jsx";
import { ChipIcon } from "../providers/ModelAndProviderIcons.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { WarningTriangleIcon as Account_WidthHeightView5 } from "../Account.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { i18n } from "@lingui/core";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";
import { AgentMemoriesPopover } from "./AgentMemoriesPopover.jsx";
import { Stack } from "../components/ui/Stack.jsx";

import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
import { TruncatedTitle } from "../components/text/TruncatedTitle.jsx";
import {
  ChangeAiAgentColumn,
  ChangeAiAgentSection,
  CharacterCardDescription,
  CharacterDescription,
  CharacterDetailLabel,
  CharacterDetailRow,
  CharacterDetailValue,
  CharacterWarningMark,
  CurrentCharacterCard,
  CurrentCharacterDescriptionText,
  CurrentCharacterDetailsButton,
  CurrentCharacterHeader,
  MappedRow,
} from "./CurrentCharacterElements.jsx";
export function CurrentCharacter({
  character,
  installedPlugins = [],
  responseModels = [],
  checkPluginsAvailable = true,
  showResetButtons,
  onReset,
  onChange,
  allowChange,
  showPlugins = true,
  memories = [],
  compact = false,
  contentWidth,
  onOpenDetails,
  showDetails = false,
  modelTitle,
  canUseTemporaryChats = false,
}) {
  const length = memories.length;
  const text = useId() + "-plugin-not-available-";
  const items =
    showPlugins && character.isEnforceAssignedPlugins
      ? Object.values(character.assignedPlugins || {})
          .filter(Boolean)
          .filter((item) => item.id || item.uuid)
          .sort((left, right) =>
            (left.id || left.uuid).localeCompare(right.id || right.uuid),
          )
          .map((assignedPlugin) => {
            const found = installedPlugins.find((installedPlugin) =>
              assignedPlugin.uuid
                ? installedPlugin.uuid === assignedPlugin.uuid
                : installedPlugin.id === assignedPlugin.id,
            );
            const matches = found?.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL";
            const unsupportedModelNames = found
              ? responseModels
                  .filter((responseModel) => {
                    const isProviderTool = (
                      responseModel.providerTools || []
                    ).includes(found.providerToolID);
                    return (
                      !responseModel.pluginSupported ||
                      (matches && !isProviderTool)
                    );
                  })
                  .map(
                    (responseModel) => responseModel.title || responseModel.id,
                  )
                  .join(", ")
              : "";
            const available =
              checkPluginsAvailable === false ||
              !!(found && !unsupportedModelNames);
            return {
              assignedPlugin,
              unsupportedModelNames,
              available,
              label:
                found?.title ||
                assignedPlugin.title ||
                i18n._({
                  id: "5mmL3y" /* Unknown plugin */,
                }),
              key: assignedPlugin.uuid || assignedPlugin.id,
            };
          })
      : [];
  if (compact) {
    const hasUnavailablePlugins = items.some(({ available }) => !available);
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
          data-tooltip-content={
            hasUnavailablePlugins ? unavailableMessage : undefined
          }
          onClick={onOpenDetails}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onOpenDetails?.();
            }
          }}
        >
          <ResolvedImageAndCharacterAvatar
            character={character}
            size="size10"
          />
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
              <Account_WidthHeightView5
                className="h-4 w-4"
                aria-hidden="true"
              />
            </CharacterWarningMark>
          ) : null}
        </CurrentCharacterDetailsButton>
        {length > 0 ? <AgentMemoriesPopover memories={memories} /> : null}
      </CurrentCharacterHeader>
    );
  }
  const mapped = items.map(
    ({ assignedPlugin, unsupportedModelNames, available, label, key }) => (
      <Box
        tone={available ? "strong" : "danger"}
        className={joinClassNames(smallLabelClasses)}
        data-tooltip-id={text + key}
        tabIndex={available ? undefined : 0}
        key={key}
      >
        {available ? (
          <Text layout="row" box="4" justify="center">
            <PluginIcon plugin={assignedPlugin} />
          </Text>
        ) : (
          <WarningTriangleIcon className="w-4 h-4" />
        )}
        <span>{label}</span>
        {available ? null : (
          <Tooltip id={text + key} place="top">
            {unsupportedModelNames ? (
              <Trans
                id="BUA20-"
                /* {unsupportedModelNames} can't use this plugin. */ values={{
                  unsupportedModelNames,
                }}
              />
            ) : (
              <Trans
                id="4AaI7a" /* This plugin is assigned to the AI agent but could not be used. Please check if you have in... */
              />
            )}
          </Tooltip>
        )}
      </Box>
    ),
  );
  const speechSource = character.speechSettings?.speechSource;
  const isMissing = !!(
    character.isEnforceSpeechSettings &&
    speechSource &&
    speechSource !== "disabled"
  );
  if (showDetails) {
    const options = {
      "openai-text-to-speech": i18n._({
        id: "GAv_8X" /* OpenAI TTS */,
      }),
      elevenlabs: i18n._({
        id: "o2is_9" /* ElevenLabs TTS */,
      }),
      browser: i18n._({
        id: "NKHjNY" /* Browser TTS */,
      }),
    };
    const trainingFilesCount = character.trainingFiles?.length || 0;
    const dynamicContextCount = character.dynamicContextEndpoints?.length || 0;
    const filtered = [
      {
        id: "model",
        isVisible: !!(character.isEnforceDefaultModel && modelTitle),
        icon: ChipIcon,
        label: i18n._({
          id: "scu3wk" /* Model */,
        }),
        value: (
          <Text layout="inlineFlex" alignItems="center" gap="1.5">
            <span>{modelTitle}</span>
            <Text
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "hNBYQY" /* This AI agent always uses this model */,
              })}
              tone="faint"
            >
              <LockIcon className="h-3.5 w-3.5" />
            </Text>
          </Text>
        ),
      },
      {
        id: "plugins",
        isVisible: mapped.length > 0,
        icon: PuzzlePieceIcon,
        label: i18n._({
          id: "ohUJJM" /* Plugins */,
        }),
        value: (
          <Column gap="1">
            <WrappingRow gapX="3" gapY="1">
              {mapped}
            </WrappingRow>
            {items
              .filter(({ available }) => !available)
              .map(({ unsupportedModelNames, label, key }) => (
                <Box tone="danger" textSize="xs" key={key}>
                  {unsupportedModelNames ? (
                    <Trans
                      id="BQuDlk"
                      /* {unsupportedModelNames} can't use {label}. */ values={{
                        unsupportedModelNames,
                        label,
                      }}
                    />
                  ) : (
                    <Trans
                      id="jwcvTr"
                      /* {label} isn't available. */ values={{
                        label,
                      }}
                    />
                  )}
                </Box>
              ))}
          </Column>
        ),
      },
      {
        id: "knowledge",
        isVisible: trainingFilesCount > 0,
        icon: DocumentIcon,
        label: i18n._({
          id: "Ev5qq2" /* Knowledge */,
        }),
        value: (
          <Trans
            id="eOaMCc"
            /* {trainingFilesCount} files */ values={{
              trainingFilesCount,
            }}
          />
        ),
      },
      {
        id: "dynamic-context",
        isVisible: dynamicContextCount > 0,
        icon: DisconnectedPlugIcon,
        label: i18n._({
          id: "tonI3H" /* Dynamic context */,
        }),
        value: (
          <Trans
            id="4GciMC"
            /* {dynamicContextCount} sources */ values={{
              dynamicContextCount,
            }}
          />
        ),
      },
      {
        id: "voice",
        isVisible: isMissing,
        icon: SpeakerWavesIcon,
        label: i18n._({
          id: "KAXSwC" /* Voice */,
        }),
        value:
          options[speechSource] ||
          i18n._({
            id: "lXGdbb" /* Assigned */,
          }),
      },
      {
        id: "memories",
        isVisible: length > 0,
        icon: BookIcon,
        label: i18n._({
          id: "QCEzof" /* Memories */,
        }),
        value: (
          <Trans
            id="SH6L34"
            /* {memoriesCount} saved */ values={{
              memoriesCount: length,
            }}
          />
        ),
      },
      {
        id: "temporary-chat",
        isVisible:
          canUseTemporaryChats && character.temporaryChatByDefault === true,
        icon: DashedChatIcon,
        label: i18n._({
          id: "Sng7u2" /* Temporary chat */,
        }),
        value: i18n._({
          id: "o7VI_o" /* On by default */,
        }),
      },
    ].filter((item) => item.isVisible);
    return (
      <div data-element-id="current-character">
        <Row align="start" gap="4">
          <ResolvedImageAndCharacterAvatar
            character={character}
            size="default"
          />
          <Stack minZero>
            <DialogTitleText
              as="div"
              tone="strong"
              scale="lg"
              weight="semibold"
            >
              {character.title}
            </DialogTitleText>
            {character.description ? (
              <CharacterDescription data-element-id="current-character-description">
                {character.description}
              </CharacterDescription>
            ) : null}
          </Stack>
        </Row>
        {filtered.length ? (
          <Column mt="4">
            {filtered.map((item) => {
              const _Viewt = item.icon;
              return (
                <CharacterDetailRow key={item.id}>
                  <CharacterDetailLabel>
                    <_Viewt className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </CharacterDetailLabel>
                  <CharacterDetailValue>{item.value}</CharacterDetailValue>
                </CharacterDetailRow>
              );
            })}
          </Column>
        ) : null}
      </div>
    );
  }
  return (
    <CurrentCharacterCard data-element-id="current-character">
      <ChangeAiAgentColumn>
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <Stack textAlign="center">
          <div className={showResetButtons ? "md:px-20" : ""}>
            <Stack layout="inlineBlock" position="relative">
              <Stack textSize="lg" weight="semibold" className="text-balance">
                {character.title}
              </Stack>
              {showResetButtons ? (
                <ChangeAiAgentSection>
                  {allowChange ? (
                    <button
                      type="button"
                      data-element-id="change-character-button"
                      data-tooltip-id="global"
                      data-tooltip-content={i18n._({
                        id: "RRTUOA" /* Change AI agent */,
                      })}
                      aria-label={i18n._({
                        id: "RRTUOA" /* Change AI agent */,
                      })}
                      onClick={onChange}
                      className={iconButtonClasses}
                    >
                      <SwapArrowsIcon className="w-5 h-5 md:w-4 md:h-4" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-element-id="reset-character-button"
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "OfhWJH" /* Reset */,
                    })}
                    aria-label={i18n._({
                      id: "OfhWJH" /* Reset */,
                    })}
                    onClick={onReset}
                    className={iconButtonClasses}
                  >
                    <HistoryRefreshIcon className="w-5 h-5 md:w-4 md:h-4" />
                  </button>
                </ChangeAiAgentSection>
              ) : null}
            </Stack>
          </div>
          {character.description ? (
            <CharacterCardDescription data-element-id="current-character-description">
              {character.description}
            </CharacterCardDescription>
          ) : null}
          <MappedRow>
            {mapped}
            {isMissing ? (
              <Box
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "k5Es8x" /* This AI agent has an assigned voice */,
                })}
                tone="strong"
                cursor="default"
                className={joinClassNames(smallLabelClasses)}
              >
                <SpeakerWavesIcon className="w-4 h-4" />
                <span>
                  <Trans id="KAXSwC" /* Voice */ />
                </span>
              </Box>
            ) : null}
            {length > 0 ? (
              <AgentMemoriesPopover memories={memories} showCount={true} />
            ) : null}
          </MappedRow>
        </Stack>
      </ChangeAiAgentColumn>
    </CurrentCharacterCard>
  );
}
