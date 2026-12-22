import * as React from "react";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../state/ApplicationConstants.jsx";
import { ToolboxSection6 } from "../../ChatPage.jsx";
import { SKILLS_PLUGIN, isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { MEMORY_PLUGIN } from "../../agents/MemoryCommandRuntime.jsx";
import BuiltInPluginCatalog from "../../data/BuiltInPluginCatalog.jsx";
import { getPluginFunctions } from "../../ChatStorage.jsx";
import { MessageUserAvatarButtonView } from "../MessageUserAvatarButtonView.jsx";
import { chatComposerCallback8 } from "../ChatComposerHandlers/chatComposerCallback8.jsx";
import { chatComposerCallback9 } from "../ChatComposerHandlers/chatComposerCallback9.jsx";
import { chatComposerCallback10 } from "../ChatComposerHandlers/chatComposerCallback10.jsx";
import { chatComposerCallback11 } from "../ChatComposerHandlers/chatComposerCallback11.jsx";
import JsCookieJsCookie from "js-cookie";
export function useChatComposerRenderAvatar({
  allPlugins,
  callback,
  callback23,
  callback24,
  callback26,
  callback27,
  chatController,
  chatID,
  currentFolder,
  enhancedRendering,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  getModelInfo,
  handlePluginClick,
  items5,
  messages,
  onUserProfileClick,
  setFlag10,
  setModel,
  trimmed,
  value10,
  value20,
  value21,
  value26,
}) {
  let items6 = React.useMemo(
    () => [
      ...allPlugins,
      SEARCH_KB_PLUGIN,
      READ_KB_DOCUMENT_PLUGIN,
      ATTACHMENTS_PLUGIN,
      ToolboxSection6.f,
      SKILLS_PLUGIN,
      MEMORY_PLUGIN,
      ...BuiltInPluginCatalog,
    ],
    [allPlugins],
  );
  let toolInfoLookup = React.useCallback(
    (value6) =>
      items6.find((item) =>
        Array.isArray(item.mcpDetails?.tools)
          ? item.mcpDetails.tools.some((tool) => tool === value6)
          : item.id === value6 ||
            getPluginFunctions(item).some(
              (item2) => item2.openaiSpec?.name === value6,
            ),
      ),
    [items6],
  );
  let lookupPluginByCallParam = React.useCallback(
    (value6) =>
      value6.pluginUUID
        ? items6.find((item) => item.uuid === value6.pluginUUID)
        : value6.function
          ? items6.find((item) =>
              Array.isArray(item.mcpDetails?.tools)
                ? item.mcpDetails.tools.some(
                    (tool) => tool === value6.function.name,
                  )
                : !!getPluginFunctions(item).some(
                    (item2) => item2.openaiSpec?.name === value6.function.name,
                  ) || item.id === value6.function.name,
            )
          : undefined,
    [items6],
  );
  let renderAvatar = React.useCallback(
    (value6) => (
      <MessageUserAvatarButtonView
        message={value6}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        fallbackAvatarURL={value21}
        findCharacterByID={findCharacterByID}
        getModelInfo={getModelInfo}
        userProfilePicURL={value10?.picURL}
        lookupPluginByCallParam={lookupPluginByCallParam}
        onUserProfileClick={onUserProfileClick}
        onCharacterAvatarClick={setFlag10}
        onBotAvatarClick={setModel}
        onPluginClick={handlePluginClick}
      />
    ),
    [
      fallbackCharacter,
      fallbackModel,
      value21,
      findCharacterByID,
      getModelInfo,
      value10?.picURL,
      lookupPluginByCallParam,
      onUserProfileClick,
      setFlag10,
      setModel,
      handlePluginClick,
    ],
  );
  let callback49 = (value6, value14) => ({
    ...value6,
    role: "assistant",
    primaryResponseID: value14.id,
    model: value14?.model,
    usage: (value14?.messages || []).slice(-1)?.[0]?.usage,
  });
  let value45 = React.useCallback(
    ({ messageUUID, responseID }) => {
      callback((items) =>
        items.map((item) => {
          if (item.uuid === messageUUID)
            if (!responseID)
              return {
                ...item,
                primaryResponseID: null,
              };
            else {
              let found = item.responses.find(
                (response2) => response2.id === responseID,
              );
              return callback49(item, found);
            }
          return item;
        }),
      );
    },
    [callback],
  );
  let value46 = React.useCallback(
    (...args) =>
      chatComposerCallback8(
        {
          callback,
          callback23,
          callback24,
          callback26,
          callback49,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          items5,
          messages,
          trimmed,
          value10,
          value20,
        },
        ...args,
      ),
    [
      items5,
      chatController,
      callback23,
      fallbackCharacter,
      currentFolder,
      value10,
      callback24,
      callback26,
      trimmed,
      chatID,
      messages,
      callback,
      value20,
      enhancedRendering,
    ],
  );
  let value47 = React.useCallback(
    (...args) =>
      chatComposerCallback9(
        {
          callback,
          callback23,
          callback24,
          callback26,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          items5,
          messages,
          value10,
          value20,
        },
        ...args,
      ),
    [
      items5,
      chatController,
      callback23,
      fallbackCharacter,
      currentFolder,
      value10,
      callback24,
      callback26,
      chatID,
      messages,
      callback,
      value20,
      enhancedRendering,
    ],
  );
  let value48 = React.useCallback(
    (...args) =>
      chatComposerCallback10(
        {
          callback,
          callback23,
          callback24,
          callback26,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          items5,
          messages,
          value10,
          value20,
          value26,
        },
        ...args,
      ),
    [
      items5,
      chatController,
      callback23,
      fallbackCharacter,
      value26,
      currentFolder,
      value10,
      callback24,
      callback26,
      chatID,
      messages,
      callback,
      value20,
      enhancedRendering,
    ],
  );
  let value49 = React.useCallback(
    (...args) =>
      chatComposerCallback11(
        {
          callback,
          callback27,
          chatController,
          messages,
          trimmed,
        },
        ...args,
      ),
    [chatController, callback27, trimmed, messages, callback],
  );
  let value50 = React.useCallback(
    ({ messageUUID, responseID }) => {
      chatController.deleteResponseItem({
        messageUUID,
        responseID,
      });
    },
    [chatController],
  );
  let value51 = React.useCallback(
    (value6) =>
      chatController
        .getActiveGenerators()
        .find((item) => item.getMetadata()?.responseID === value6),
    [chatController],
  );
  return {
    lookupPluginByCallParam,
    renderAvatar,
    toolInfoLookup,
    value45,
    value46,
    value47,
    value48,
    value49,
    value50,
    value51,
  };
}
