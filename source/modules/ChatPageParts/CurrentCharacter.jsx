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
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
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
          .map((item) => {
            const found = installedPlugins.find((installedPlugin) =>
              item.uuid
                ? installedPlugin.uuid === item.uuid
                : installedPlugin.id === item.id,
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
            const matches2 =
              checkPluginsAvailable === false ||
              !!(found && !unsupportedModelNames);
            return {
              assignedPlugin: item,
              unsupportedModelNames,
              available: matches2,
              label:
                found?.title ||
                item.title ||
                i18n._({
                  id: "5mmL3y" /* Unknown plugin */,
                }),
              key: item.uuid || item.id,
            };
          })
      : [];
  if (compact) {
    const hasUnavailablePlugins = items.some(({ available }) => !available);
    const unavailableMessage = i18n._({
      id: "wNkqsH" /* Some assigned plugins aren't available. Open the details to see why. */,
    });
    return (
      <Stack
        data-element-id="current-character"
        mx="auto"
        mb="4"
        layout="row"
        fullWidth
        align="center"
        gap="1"
        style={{
          maxWidth: contentWidth,
        }}
      >
        <Stack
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
          layout="row"
          align="center"
          gap="3"
          grow
          minZero
          padding="2"
          rounded="xl"
          textAlign="start"
          transition="colors"
          className="sm:hover:bg-slate-900/5 active:bg-slate-900/10 focus-visible:outline-blue-600 sm:dark:hover:bg-white/5 dark:active:bg-white/10"
        >
          <ResolvedImageAndCharacterAvatar
            character={character}
            size="size10"
          />
          <Text minZero>
            <Text block truncate scale="base" weight="semibold" tone="strong">
              {character.title}
            </Text>
            {character.description ? (
              <Text
                data-element-id="current-character-description"
                block
                truncate
                scale="sm"
                tone="body"
              >
                {character.description}
              </Text>
            ) : null}
          </Text>
          {hasUnavailablePlugins ? (
            <Text
              role="img"
              aria-label={unavailableMessage}
              ms="auto"
              noShrink
              padding="1"
              tone="danger"
            >
              <Account_WidthHeightView5
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Text>
          ) : null}
        </Stack>
        {length > 0 ? <AgentMemoriesPopover memories={memories} /> : null}
      </Stack>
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
    const length2 = character.trainingFiles?.length || 0;
    const length3 = character.dynamicContextEndpoints?.length || 0;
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
        isVisible: length2 > 0,
        icon: DocumentIcon,
        label: i18n._({
          id: "Ev5qq2" /* Knowledge */,
        }),
        value: (
          <Trans
            id="eOaMCc"
            /* {trainingFilesCount} files */ values={{
              trainingFilesCount: length2,
            }}
          />
        ),
      },
      {
        id: "dynamic-context",
        isVisible: length3 > 0,
        icon: DisconnectedPlugIcon,
        label: i18n._({
          id: "tonI3H" /* Dynamic context */,
        }),
        value: (
          <Trans
            id="4GciMC"
            /* {dynamicContextCount} sources */ values={{
              dynamicContextCount: length3,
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
              <Box
                data-element-id="current-character-description"
                tone="body"
                textSize="sm"
                mt="1"
                preLine
              >
                {character.description}
              </Box>
            ) : null}
          </Stack>
        </Row>
        {filtered.length ? (
          <Column mt="4">
            {filtered.map((item) => {
              const _Viewt = item.icon;
              return (
                <Row align="start" gap="3" py="1.5" textSize="sm" key={item.id}>
                  <Stack
                    tone="body"
                    layout="row"
                    align="center"
                    gap="2"
                    noShrink
                    className="min-h-6 w-36"
                  >
                    <_Viewt className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Stack>
                  <Stack
                    tone="strong"
                    layout="row"
                    align="center"
                    grow
                    minZero
                    className="min-h-6"
                  >
                    {item.value}
                  </Stack>
                </Row>
              );
            })}
          </Column>
        ) : null}
      </div>
    );
  }
  return (
    <Stack
      data-element-id="current-character"
      padding="4"
      layout="row"
      align="center"
      justify="center"
      mb="8"
      maxWidth="lg"
      mx="auto"
    >
      <Column align="center" justify="center" gap="4" antialiased>
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <Stack textAlign="center">
          <div className={showResetButtons ? "md:px-20" : ""}>
            <Stack layout="inlineBlock" position="relative">
              <Stack textSize="lg" weight="semibold" className="text-balance">
                {character.title}
              </Stack>
              {showResetButtons ? (
                <Stack
                  layout="row"
                  align="center"
                  justify="center"
                  mtMd="0"
                  mt="1"
                  className="md:absolute md:start-full md:top-1/2 md:ms-1.5 md:-translate-y-1/2"
                >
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
                </Stack>
              ) : null}
            </Stack>
          </div>
          {character.description ? (
            <Box
              data-element-id="current-character-description"
              tone="body"
              textSize="sm"
              mt="2"
              preLine
            >
              {character.description}
            </Box>
          ) : null}
          <CenteredRow
            mt="3"
            gapX="4"
            gapY="1.5"
            wrapItems
            className="empty:hidden"
            cursor="default"
          >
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
          </CenteredRow>
        </Stack>
      </Column>
    </Stack>
  );
}
