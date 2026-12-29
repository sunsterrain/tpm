import type { Dispatch } from "react";
import type { Agent } from "../../../../shared/types";
import { useCallback, useMemo } from "react";
import * as Lodash from "lodash";

function isInsideIframe() {
  try {
    return window.self !== window.top;
  } catch (error) {
    return true;
  }
}

export function useChatScroll({
  getModelDefaults,
  getInitialChatParams,
  chatMessagesScrollerRef,
  isNewChat,
  setModelParameters,
  setActiveThinkingOptions,
  setIsStreaming,
  setActiveSystemMessage,
}: {
  getModelDefaults: (...args: any[]) => any;
  getInitialChatParams: (...args: any[]) => any;
  chatMessagesScrollerRef: { current: any };
  isNewChat: boolean;
  setModelParameters: Dispatch<any>;
  setActiveThinkingOptions: Dispatch<any>;
  setIsStreaming: Dispatch<any>;
  setActiveSystemMessage: Dispatch<any>;
}) {
  const scrollChatTo = useCallback(
    (scrollTop: number | undefined, isSmooth = true, force?: boolean) => {
      if (!chatMessagesScrollerRef.current) return;
      let scrollHeight = scrollTop;
      if (!scrollHeight) {
        scrollHeight = chatMessagesScrollerRef.current.scrollHeight;
      }
      chatMessagesScrollerRef.current.scrollTo({
        top: scrollHeight,
        behavior: isInsideIframe() || !isSmooth ? undefined : "smooth",
      });
    },
    [],
  );
  const scrollChatInstantly = useCallback(
    (scrollTop: number | undefined, force: any) => {
      scrollChatTo(scrollTop, false, force);
    },
    [scrollChatTo],
  );
  const scrollToFirstResponse = useCallback(
    (position = "end", force?: boolean) => {
      const firstResponseElement: any = document.querySelectorAll(".response-block")[0];
      scrollChatTo(
        Math.max(
          firstResponseElement?.offsetTop -
            100 +
            (position === "end" ? firstResponseElement?.offsetHeight : 0),
          0,
        ),
        true,
        force,
      );
    },
    [scrollChatTo],
  );
  const scrollChatThrottled = useMemo(
    () => Lodash.default.throttle(() => scrollChatInstantly(undefined, "throttle_scroll"), 100),
    [scrollChatInstantly],
  );
  const applyModelDefaults = useCallback(
    ({ model, character }: { model: string | null | undefined; character: Agent | null }) => {
      if (!isNewChat) {
        const { streaming, reasoningEffort, thinkingOptions } = getModelDefaults(model);
        if (streaming !== undefined) {
          setIsStreaming(streaming);
        }
        if (reasoningEffort !== undefined) {
          setModelParameters((previousModelParameters: any) => ({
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
