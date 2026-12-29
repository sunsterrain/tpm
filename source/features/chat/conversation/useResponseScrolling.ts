import type { ModelResponseGenerator } from "../generation/ModelResponseGenerator.ts";
import type { Dispatch, SetStateAction } from "react";
import type { Message } from "../../../shared/types";
import { useRef, useEffect } from "react";
import type { ModelBranch } from "../../../shared/types";

/** Keeps the chosen answer of a multi-model reply in view, and follows the user when they scroll sideways. */
export function useResponseScrolling({
  message,
  readOnly,
  responses,
  getGenerator,
  setStreamingResponses,
  generator,
  setLoading,
  setDeltaMessage,
  showsAllResponses,
  setShowsAllResponses,
  searchMatchedResponseID,
  setHighlightedResponseID,
  setActiveResponseID,
  activeResponseID,
}: {
  message: Message;
  readOnly: boolean;
  responses: ModelBranch[];
  getGenerator: (...args: any[]) => any;
  setStreamingResponses: Dispatch<SetStateAction<Record<string, any>>>;
  generator: ModelResponseGenerator;
  setLoading: Dispatch<SetStateAction<boolean>>;
  setDeltaMessage: Dispatch<any>;
  showsAllResponses: boolean;
  setShowsAllResponses: Dispatch<SetStateAction<boolean>>;
  searchMatchedResponseID: boolean | undefined;
  setHighlightedResponseID: Dispatch<SetStateAction<string | null>>;
  setActiveResponseID: Dispatch<SetStateAction<string | true>>;
  activeResponseID: string | boolean;
}) {
  const divRef = useRef<any>(null);
  const scrollTimerRef = useRef<any>(null);
  const isAutoScrollingRef = useRef(false);
  const primaryResponseIDRef = useRef(message.primaryResponseID);
  useEffect(() => {
    if (readOnly) return;
    const cleanups: any[] = [];
    for (const item of responses) {
      const generator = getGenerator(item.id);
      if (!generator || generator.isClosed()) continue;
      setStreamingResponses((previousRecord) => ({
        ...previousRecord,
        [item.id]: true,
      }));
      const handleStreamChunk = () => {
        setStreamingResponses((previousRecord) => ({
          ...previousRecord,
          [item.id]: false,
        }));
      };
      generator.on("closed", handleStreamChunk);
      cleanups.push(() => {
        generator.off("closed", handleStreamChunk);
      });
    }
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, [responses, getGenerator, readOnly]);
  useEffect(() => {
    if (!generator || generator.isClosed()) {
      setLoading(false);
      setDeltaMessage(null);
      return;
    }
    setLoading(true);
    const handleStreamChunk = (deltaMessage: any) => {
      setDeltaMessage(deltaMessage);
      setLoading(true);
    };
    const handleStreamClosed = () => {
      setLoading(false);
      setDeltaMessage(null);
    };
    generator.on("streamTextChunk", handleStreamChunk);
    generator.on("closed", handleStreamClosed);
    return () => {
      generator.off("streamTextChunk", handleStreamChunk);
      generator.off("closed", handleStreamClosed);
    };
  }, [generator]);
  useEffect(() => {
    if (
      !readOnly &&
      showsAllResponses &&
      message.primaryResponseID &&
      !primaryResponseIDRef.current
    ) {
      setShowsAllResponses(false);
    }
  }, [message.primaryResponseID, readOnly]);
  const showsAllResponsesRef = useRef(!!searchMatchedResponseID);
  useEffect(() => {
    if (showsAllResponsesRef.current) {
      showsAllResponsesRef.current = false;
      return;
    }
    if (showsAllResponses && message.primaryResponseID) {
      setHighlightedResponseID(message.primaryResponseID);
      setActiveResponseID(message.primaryResponseID);
      scrollToResponse(message.primaryResponseID);
    }
  }, [showsAllResponses, message.primaryResponseID]);
  useEffect(() => {
    if (searchMatchedResponseID) {
      if (!showsAllResponses) {
        showsAllResponsesRef.current = true;
        setShowsAllResponses(true);
      }
      setActiveResponseID(searchMatchedResponseID);
      scrollToResponse(searchMatchedResponseID, {
        horizontalOnly: true,
        behavior: "auto",
      });
    }
  }, [searchMatchedResponseID]);
  const scrollToResponse = (
    highlightedResponseID: string | boolean,
    {
      horizontalOnly = false,
      behavior = "smooth",
    }: { horizontalOnly?: boolean; behavior?: string } = {},
  ) => {
    if (!highlightedResponseID) return;
    const tryScroll = (attemptsLeft: number) => {
      const responseElement = document.getElementById("response-" + highlightedResponseID);
      if (!(responseElement && responseElement.getClientRects().length > 0)) {
        if (attemptsLeft > 0) {
          requestAnimationFrame(() => tryScroll(attemptsLeft - 1));
        }
        return;
      }
      if (divRef.current) {
        isAutoScrollingRef.current = true;
        const offsetLeft = responseElement.offsetLeft - divRef.current.offsetLeft;
        const paddingLeft = Number(
          window
            .getComputedStyle(divRef.current, null)
            ?.getPropertyValue("padding-left")
            ?.replace("px", ""),
        );
        divRef.current.scrollTo({
          left: offsetLeft - paddingLeft - 10,
          behavior,
        });
        clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = setTimeout(() => {
          isAutoScrollingRef.current = false;
        }, 2000);
      }
      if (horizontalOnly) return;
      const scrollContainer = document.querySelector('[data-element-id="chat-space-middle-part"]');
      if (scrollContainer) {
        const elements = responseElement.querySelectorAll(
          '[data-element-id="response-block"][data-message-role="user"]',
        );
        const lastContentElement = elements[elements.length - 1];
        const contentElement =
          responseElement.querySelector('[data-element-id="multi-response-content"]') ||
          responseElement;
        const scrollTop = scrollContainer.scrollTop;
        const rect = scrollContainer.getBoundingClientRect();
        const targetTop =
          scrollTop +
          ((lastContentElement || contentElement).getBoundingClientRect().top - rect.top) -
          128;
        const isAlreadyThere = Math.abs(scrollTop - targetTop) < 5;
        requestAnimationFrame(() => {
          scrollContainer.scrollTo({
            top: targetTop,
            behavior: isAlreadyThere ? "auto" : "smooth",
          });
        });
      }
    };
    tryScroll(5);
  };
  useEffect(() => {
    const scroller = divRef.current;
    if (!scroller) return;
    const handleScroll = () => {
      if (isAutoScrollingRef.current) return;
      const rect = scroller.getBoundingClientRect();
      const viewCenter = rect.left + rect.width / 2;
      let highlightedResponseID = null;
      let closestDistance = Infinity;
      responses.forEach((item) => {
        const responseElement = document.getElementById("response-" + item.id);
        if (responseElement) {
          const responseRect = responseElement.getBoundingClientRect();
          const distance = Math.abs(responseRect.left + responseRect.width / 2 - viewCenter);
          if (distance < closestDistance) {
            closestDistance = distance;
            highlightedResponseID = item.id;
          }
        }
      });
      if (highlightedResponseID && highlightedResponseID !== activeResponseID) {
        setActiveResponseID(highlightedResponseID);
        setHighlightedResponseID(null);
      }
    };
    scroller.addEventListener("scroll", handleScroll);
    return () => {
      scroller.removeEventListener("scroll", handleScroll);
    };
  }, [responses, activeResponseID]);
  useEffect(() => {
    if (readOnly) return;
    const scroller = divRef.current;
    if (!scroller || searchMatchedResponseID) return;
    const paddingLeft = Number(
      window.getComputedStyle(scroller, null)?.getPropertyValue("padding-left")?.replace("px", ""),
    );
    const left = Math.min((scroller.scrollWidth - scroller.clientWidth) / 2, paddingLeft);
    scroller.scrollTo({
      left,
      behavior: "auto",
    });
  }, [readOnly]);
  return { divRef, scrollToResponse };
}
