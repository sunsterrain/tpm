import { HistoryRefreshIcon } from "../icons/HistoryRefreshIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { DisconnectedPlugIcon } from "../icons/DisconnectedPlugIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { PuzzlePieceIcon } from "../icons/PuzzlePieceIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import * as React from "react";
import {
  smallLabelClasses,
  SpeakerWavesIcon,
  FillSecondaryfillView2,
  iconButtonClasses,
  WidthHeightView5,
} from "../ChatPage.jsx";
import { LockIcon } from "../ProviderSettings.jsx";
import { ChipIcon } from "../providers/ModelAndProviderIcons.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { WarningTriangleIcon as Account_WidthHeightView5 } from "../Account.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { i18n } from "@lingui/core";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";
import { DialogTitle } from "@headlessui/react";
import { AgentMemoriesPopoverView } from "./AgentMemoriesPopoverView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
  let length = memories.length,
    text = React.useId() + "-plugin-not-available-",
    items =
      showPlugins && character.isEnforceAssignedPlugins
        ? Object.values(character.assignedPlugins || {})
            .filter(Boolean)
            .filter((item) => item.id || item.uuid)
            .sort((left, right) =>
              (left.id || left.uuid).localeCompare(right.id || right.uuid),
            )
            .map((item) => {
              let found = installedPlugins.find((installedPlugin) =>
                  item.uuid
                    ? installedPlugin.uuid === item.uuid
                    : installedPlugin.id === item.id,
                ),
                matches = found?.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL",
                text2 = found
                  ? responseModels
                      .filter((responseModel) => {
                        let value = (
                          responseModel.providerTools || []
                        ).includes(found.providerToolID);
                        return (
                          !responseModel.pluginSupported || (matches && !value)
                        );
                      })
                      .map((item2) => item2.title || item2.id)
                      .join(", ")
                  : "",
                matches2 =
                  false === checkPluginsAvailable || !!(found && !text2);
              return {
                assignedPlugin: item,
                unsupportedModelNames: text2,
                available: matches2,
                label:
                  found?.title ||
                  item.title ||
                  i18n._({
                    id: "5mmL3y",
                  }),
                key: item.uuid || item.id,
              };
            })
        : [];
  if (compact) {
    let value = items.some(({ available }) => !available),
      value2 = i18n._({
        id: "wNkqsH",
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
        <div
          role="button"
          tabIndex={0}
          data-element-id="current-character-details-button"
          data-tooltip-id={value ? "global" : void 0}
          data-tooltip-content={value ? value2 : void 0}
          onClick={onOpenDetails}
          onKeyDown={(event) => {
            if ("Enter" === event.key || " " === event.key) {
              event.preventDefault();
              onOpenDetails?.();
            }
          }}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 text-start transition-colors sm:hover:bg-slate-900/5 active:bg-slate-900/10 focus-visible:outline-blue-600 sm:dark:hover:bg-white/5 dark:active:bg-white/10"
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
          {value ? (
            <Text
              role="img"
              aria-label={value2}
              className="ms-auto"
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
        </div>
        {length > 0 ? <AgentMemoriesPopoverView memories={memories} /> : null}
      </Stack>
    );
  }
  let mapped = items.map(
      ({
        assignedPlugin,
        unsupportedModelNames,
        available,
        label: label2,
        key,
      }) => (
        <div
          className={joinClassNames(
            smallLabelClasses,
            available
              ? "text-slate-900 dark:text-white"
              : "text-red-600 dark:text-red-400",
          )}
          data-tooltip-id={text + key}
          tabIndex={available ? void 0 : 0}
          key={key}
        >
          {available ? (
            <span className="w-4 h-4 flex items-center justify-center">
              <PluginIcon plugin={assignedPlugin} />
            </span>
          ) : (
            <WarningTriangleIcon className="w-4 h-4" />
          )}
          <span>{label2}</span>
          {available ? null : (
            <Tooltip id={text + key} place="top">
              {unsupportedModelNames ? (
                <Trans
                  id="BUA20-"
                  values={{
                    unsupportedModelNames,
                  }}
                />
              ) : (
                <Trans id="4AaI7a" />
              )}
            </Tooltip>
          )}
        </div>
      ),
    ),
    speechSource = character.speechSettings?.speechSource,
    isMissing = !!(
      character.isEnforceSpeechSettings &&
      speechSource &&
      "disabled" !== speechSource
    );
  if (showDetails) {
    let options = {
        "openai-text-to-speech": i18n._({
          id: "GAv_8X",
        }),
        elevenlabs: i18n._({
          id: "o2is_9",
        }),
        browser: i18n._({
          id: "NKHjNY",
        }),
      },
      length2 = character.trainingFiles?.length || 0,
      length3 = character.dynamicContextEndpoints?.length || 0,
      filtered = [
        {
          id: "model",
          isVisible: !!(character.isEnforceDefaultModel && modelTitle),
          icon: ChipIcon,
          label: i18n._({
            id: "scu3wk",
          }),
          value: (
            <Text layout="inlineFlex" className="items-center" gap="1.5">
              <span>{modelTitle}</span>
              <Text
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "hNBYQY",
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
            id: "ohUJJM",
          }),
          value: (
            <Stack layout="column" gap="1">
              <Stack layout="wrap" gapX="3" gapY="1">
                {mapped}
              </Stack>
              {items
                .filter(({ available }) => !available)
                .map(({ unsupportedModelNames, label: label2, key }) => (
                  <div
                    className="text-xs text-red-600 dark:text-red-400"
                    key={key}
                  >
                    {unsupportedModelNames ? (
                      <Trans
                        id="BQuDlk"
                        values={{
                          unsupportedModelNames,
                          label: label2,
                        }}
                      />
                    ) : (
                      <Trans
                        id="jwcvTr"
                        values={{
                          label: label2,
                        }}
                      />
                    )}
                  </div>
                ))}
            </Stack>
          ),
        },
        {
          id: "knowledge",
          isVisible: length2 > 0,
          icon: DocumentIcon,
          label: i18n._({
            id: "Ev5qq2",
          }),
          value: (
            <Trans
              id="eOaMCc"
              values={{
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
            id: "tonI3H",
          }),
          value: (
            <Trans
              id="4GciMC"
              values={{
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
            id: "KAXSwC",
          }),
          value:
            options[speechSource] ||
            i18n._({
              id: "lXGdbb",
            }),
        },
        {
          id: "memories",
          isVisible: length > 0,
          icon: BookIcon,
          label: i18n._({
            id: "QCEzof",
          }),
          value: (
            <Trans
              id="SH6L34"
              values={{
                memoriesCount: length,
              }}
            />
          ),
        },
        {
          id: "temporary-chat",
          isVisible:
            canUseTemporaryChats && true === character.temporaryChatByDefault,
          icon: FillSecondaryfillView2,
          label: i18n._({
            id: "Sng7u2",
          }),
          value: i18n._({
            id: "o7VI_o",
          }),
        },
      ].filter((item) => item.isVisible);
    return (
      <div data-element-id="current-character">
        <Stack layout="row" align="start" gap="4">
          <ResolvedImageAndCharacterAvatar
            character={character}
            size="default"
          />
          <Stack minZero>
            <DialogTitle
              as="div"
              className="text-lg font-semibold text-slate-900 dark:text-white"
            >
              {character.title}
            </DialogTitle>
            {character.description ? (
              <div
                data-element-id="current-character-description"
                className="mt-1 whitespace-pre-line text-sm text-slate-600 dark:text-slate-400"
              >
                {character.description}
              </div>
            ) : null}
          </Stack>
        </Stack>
        {filtered.length ? (
          <Stack mt="4" layout="column">
            {filtered.map((item) => {
              let _Viewt2 = item.icon;
              return (
                <Stack
                  layout="row"
                  align="start"
                  gap="3"
                  py="1.5"
                  textSize="sm"
                  key={item.id}
                >
                  <div className="flex min-h-6 w-36 shrink-0 items-center gap-2 text-slate-600 dark:text-slate-400">
                    <_Viewt2 className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <div className="flex min-h-6 min-w-0 flex-1 items-center text-slate-900 dark:text-white">
                    {item.value}
                  </div>
                </Stack>
              );
            })}
          </Stack>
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
      className="max-w-lg"
      mx="auto"
    >
      <Stack
        antialiased
        layout="row"
        align="center"
        justify="center"
        gap="4"
        className="flex-col"
      >
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <Stack textAlign="center">
          <div className={showResetButtons ? "md:px-20" : ""}>
            <div className="relative inline-block">
              <Stack textSize="lg" weight="semibold" className="text-balance">
                {character.title}
              </Stack>
              {showResetButtons ? (
                <div className="mt-1 flex items-center justify-center md:absolute md:start-full md:top-1/2 md:mt-0 md:ms-1.5 md:-translate-y-1/2">
                  {allowChange ? (
                    <button
                      type="button"
                      data-element-id="change-character-button"
                      data-tooltip-id="global"
                      data-tooltip-content={i18n._({
                        id: "RRTUOA",
                      })}
                      aria-label={i18n._({
                        id: "RRTUOA",
                      })}
                      onClick={onChange}
                      className={iconButtonClasses}
                    >
                      <WidthHeightView5 className="w-5 h-5 md:w-4 md:h-4" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-element-id="reset-character-button"
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "OfhWJH",
                    })}
                    aria-label={i18n._({
                      id: "OfhWJH",
                    })}
                    onClick={onReset}
                    className={iconButtonClasses}
                  >
                    <HistoryRefreshIcon className="w-5 h-5 md:w-4 md:h-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          {character.description ? (
            <div
              data-element-id="current-character-description"
              className="mt-2 text-sm text-slate-600 dark:text-slate-400 whitespace-pre-line"
            >
              {character.description}
            </div>
          ) : null}
          <Stack
            mt="3"
            layout="row"
            align="center"
            justify="center"
            gapX="4"
            gapY="1.5"
            wrapItems
            className="empty:hidden"
            cursor="default"
          >
            {mapped}
            {isMissing ? (
              <div
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "k5Es8x",
                })}
                className={joinClassNames(
                  smallLabelClasses,
                  "text-slate-900 dark:text-white cursor-default",
                )}
              >
                <SpeakerWavesIcon className="w-4 h-4" />
                <span>
                  <Trans id="KAXSwC" />
                </span>
              </div>
            ) : null}
            {length > 0 ? (
              <AgentMemoriesPopoverView memories={memories} showCount={true} />
            ) : null}
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
