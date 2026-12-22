import { useCallback, useMemo } from "react";
import * as Lodash from "lodash";
import "../../ChatUtilities.jsx";
import "../../ChatPage.jsx";
import "../ChatComposerHandlers/attachFiles.jsx";
import "@lingui/react";
import "../../ui/InteractionHooks.jsx";
import "next/router";
import "../../ui/MountEffectHook.jsx";
import "../ChatComposerHandlers/chatComposerMountEffect.jsx";
import "../../chat/AttachmentReferenceResolver.jsx";
import "../../providers/UsageLimitUtilities.jsx";
import "../../ProviderCatalog.jsx";
import "../../providers/OpenAIChatCompletionsAdapter.jsx";
export function useChatScroll({
  getModelDefaults,
  getInitialChatParams,
  chatMessagesScrollerRef,
  isNewChat,
  setModelParameters,
  setActiveThinkingOptions,
  setIsStreaming,
  setActiveSystemMessage,
}) {
  const scrollChatTo = useCallback((value6, value14 = true, value15) => {
    if (!chatMessagesScrollerRef.current) return;
    let scrollHeight = value6;
    if (!scrollHeight) {
      scrollHeight = chatMessagesScrollerRef.current.scrollHeight;
    }
    chatMessagesScrollerRef.current.scrollTo({
      top: scrollHeight,
      behavior:
        (function () {
          try {
            return window.self !== window.top;
          } catch (error) {
            return true;
          }
        })() || !value14
          ? undefined
          : "smooth",
    });
  }, []);
  const scrollChatInstantly = useCallback(
    (value6, value14) => {
      scrollChatTo(value6, false, value14);
    },
    [scrollChatTo],
  );
  const scrollToFirstResponse = useCallback(
    (value6 = "end", value14) => {
      const element = document.querySelectorAll(".response-block")[0];
      scrollChatTo(
        Math.max(
          element?.offsetTop -
            100 +
            (value6 === "end" ? element?.offsetHeight : 0),
          0,
        ),
        true,
        value14,
      );
    },
    [scrollChatTo],
  );
  const scrollChatThrottled = useMemo(
    () =>
      Lodash.default.throttle(
        () => scrollChatInstantly(undefined, "throttle_scroll"),
        100,
      ),
    [scrollChatInstantly],
  );
  const applyModelDefaults = useCallback(
    ({ model, character }) => {
      if (!isNewChat) {
        const { streaming, reasoningEffort, thinkingOptions } =
          getModelDefaults(model);
        if (streaming !== undefined) {
          setIsStreaming(streaming);
        }
        if (reasoningEffort !== undefined) {
          setModelParameters((previousModelParameters) => ({
            ...previousModelParameters,
            reasoningEffort,
          }));
        }
        if (thinkingOptions !== undefined) {
          setActiveThinkingOptions(thinkingOptions);
        }
        return;
      }
      const { streaming, systemMessage, thinkingOptions, ...modelParameters } =
        getInitialChatParams({
          model,
          character,
        });
      setModelParameters(modelParameters);
      setIsStreaming(streaming);
      setActiveThinkingOptions(thinkingOptions);
      if (systemMessage !== undefined) {
        setActiveSystemMessage(systemMessage);
      }
    },
    [getModelDefaults, getInitialChatParams, isNewChat],
  );
  return {
    scrollChatTo,
    scrollChatInstantly,
    scrollToFirstResponse,
    scrollChatThrottled,
    applyModelDefaults,
  };
}
