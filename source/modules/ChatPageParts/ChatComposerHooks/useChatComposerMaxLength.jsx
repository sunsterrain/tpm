import {
  isChatFeatureEnabled,
  defaultExportSelections,
  countOutputSettingsChars,
  getMessageText,
  _3 as ChatUtilities__3,
} from "../../ChatUtilities.jsx";
import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { ATTACHMENT_REF_TYPE } from "../../chat/AttachmentReferenceResolver.jsx";
import { LIMIT_BY } from "../../providers/UsageLimitUtilities.jsx";
import { getProviderApiType } from "../../ProviderCatalog.jsx";
import { mergeByName } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
import * as Lodash from "lodash";
import { useKeyboardShortcut } from "../useKeyboardShortcut.jsx";
import { replaceFirstTextPart } from "../../ChatPage.jsx";
export function useChatComposerMaxLength({
  _ViewlSRef,
  activatePlugins,
  allPlugins,
  attachmentRegistry,
  charactersByMessageLimits,
  chatFeatures,
  enabledPluginsMap2,
  fallbackCharacter,
  getProviderInfoByID,
  int,
  isMissing5,
  isNewChat,
  isOpen,
  isTemporaryChat,
  messages,
  modelInfo,
  modelParameters,
  outputCustomInstructions,
  outputFormat,
  outputLanguage,
  outputStyle,
  outputTone,
  overrideBotAvatarURL,
  preloadChatData,
  ref4,
  searchTarget,
  setDefaultModelParameters,
  setModelParameters,
  setState9,
  setThinkingOptions,
  state3,
  state4,
  state6,
  state9,
  streaming3,
  syncSettingsEnabledMap,
  syncStats,
  systemMessage2,
}) {
  let thinkingSupported =
    modelInfo?.thinkingSupported &&
    isChatFeatureEnabled("showThinkingProcess", chatFeatures);
  React.useEffect(() => {
    thinkingSupported || setState9(null);
  }, [thinkingSupported, setState9]);
  React.useEffect(() => {
    !modelParameters.reasoningEffort && state9 && setState9(null);
  }, [modelParameters.reasoningEffort, state9]);
  let attachments2 =
    syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments;
  React.useEffect(() => {
    (!isTemporaryChat || isMissing5) &&
      syncStats?.apis?.blobv2 &&
      attachments2 &&
      JsCookieJsCookie.get("typingmindcloud_token") &&
      state3
        .filter(
          (item) =>
            !item.sync &&
            item.type !== ATTACHMENT_REF_TYPE &&
            !attachmentRegistry[item.id] &&
            !state4.has(item.id) &&
            !state6.has(item.id),
        )
        .forEach((item) => {
          ref4.current.queueUpload(item, {
            temporary: true,
          });
        });
  }, [
    state3,
    attachmentRegistry,
    attachments2,
    syncStats,
    state4,
    state6,
    isTemporaryChat,
    isMissing5,
  ]);
  let messageIndex = searchTarget?.messageIndex ?? -1;
  React.useEffect(() => {
    if (int && preloadChatData?.messages && -1 !== messageIndex) {
      let messages2 = preloadChatData.messages;
      _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(messageIndex - parseInt(int / 2), 0),
        end: Math.min(messageIndex + parseInt(int / 2), messages2.length - 1),
      });
      setTimeout(() => {
        document.getElementById("highlighted-message")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [preloadChatData, messageIndex, int]);
  let value21 = React.useMemo(
    () =>
      fallbackCharacter?.avatarURL ||
      modelInfo.iconUrl ||
      overrideBotAvatarURL ||
      undefined,
    [fallbackCharacter?.avatarURL, modelInfo.iconUrl, overrideBotAvatarURL],
  );
  let value22 = React.useMemo(() => {
    let mapped = charactersByMessageLimits
        .filter(
          (charactersByMessageLimit) =>
            charactersByMessageLimit.entity === LIMIT_BY.MODEL &&
            charactersByMessageLimit.entityID === modelInfo.id,
        )
        .map((item) => item.rule.quantity),
      mapped2 = charactersByMessageLimits
        .filter(
          (charactersByMessageLimit) =>
            charactersByMessageLimit.entity === LIMIT_BY.CHARACTER &&
            charactersByMessageLimit.entityID === fallbackCharacter?.id,
        )
        .map((item) => item.rule.quantity),
      mapped3 = charactersByMessageLimits
        .filter(
          (charactersByMessageLimit) =>
            charactersByMessageLimit.entity === LIMIT_BY.USER,
        )
        .map((item) => item.rule.quantity),
      list = [
        ...mapped,
        ...mapped2,
        ...charactersByMessageLimits
          .filter(
            (charactersByMessageLimit) =>
              charactersByMessageLimit.entity === LIMIT_BY.ORG,
          )
          .map((item) => item.rule.quantity),
        ...mapped3,
      ];
    return list.length ? Math.min(...list) : 0;
  }, [fallbackCharacter, charactersByMessageLimits, modelInfo]);
  let matches9 = value22 > 0;
  let maxLength = matches9
    ? Math.max(
        value22 -
          countOutputSettingsChars({
            outputTone,
            outputLanguage,
            outputStyle,
            outputFormat,
            outputCustomInstructions,
          }),
        0,
      )
    : undefined;
  let value23 = React.useMemo(
    () =>
      Object.keys(enabledPluginsMap2)
        .filter((item) => enabledPluginsMap2[item]?.enabled)
        .filter(Boolean)
        .map((item) => allPlugins.find((allPlugin) => allPlugin.id === item))
        .filter(Boolean),
    [enabledPluginsMap2, allPlugins],
  );
  let items4 = React.useMemo(() => {
    let providerInfoByID = getProviderInfoByID(modelInfo?.providerID),
      providerApiType = getProviderApiType({
        providerInfo: providerInfoByID,
        apiType: modelInfo?.apiType,
      }),
      found = mergeByName(
        providerApiType?.supportedParameters || [],
        modelInfo?.supportedParameters || [],
      ).find((item) => item.name === "reasoningEffort");
    return Array.isArray(found?.options) ? found.options : null;
  }, [getProviderInfoByID, modelInfo]);
  let isMissing8 =
    thinkingSupported && (!items4 || items4.some((item) => item !== "none"));
  let value24 = React.useCallback(
    (value6) => {
      let reasoningEffort = value6?.reasoningEffort || null,
        state92 = value6?.enabled
          ? {
              enabled: true,
            }
          : null;
      setState9(state92);
      setModelParameters((previousModelParameters) => ({
        ...previousModelParameters,
        reasoningEffort: reasoningEffort,
      }));
      if (isNewChat) {
        setThinkingOptions(state92);
        setDefaultModelParameters((previousDefaultModelParameters) => ({
          ...previousDefaultModelParameters,
          reasoningEffort: reasoningEffort,
        }));
      }
    },
    [isNewChat, setDefaultModelParameters, setThinkingOptions],
  );
  let items5 = React.useMemo(
    () => (modelInfo.pluginSupported && activatePlugins ? value23 : []),
    [modelInfo, activatePlugins, value23],
  );
  let value25 = React.useMemo(
    () =>
      messages
        .filter((message) => message.tool_calls?.length)
        .map((item) => item.tool_calls)
        .flat()
        .map((item) => item?.function?.name)
        .filter(Boolean)
        .map((item) => allPlugins.find((allPlugin) => allPlugin.id === item))
        .map((item) =>
          Lodash.default.pick(item, [
            "id",
            "uuid",
            "title",
            "emoji",
            "iconURL",
          ]),
        ),
    [messages, allPlugins],
  );
  let value26 = React.useMemo(
    () => ({
      ...modelParameters,
      streaming: streaming3,
      outputTone,
      outputLanguage,
      outputStyle,
      outputFormat,
      outputCustomInstructions,
      showOutputSettings: isOpen,
      systemMessage: systemMessage2,
      thinkingOptions: state9,
    }),
    [
      modelParameters,
      streaming3,
      outputTone,
      outputLanguage,
      outputStyle,
      outputFormat,
      outputCustomInstructions,
      isOpen,
      systemMessage2,
      state9,
    ],
  );
  return {
    isMissing8,
    items4,
    items5,
    matches9,
    maxLength,
    messageIndex,
    value21,
    value22,
    value24,
    value25,
    value26,
  };
}
