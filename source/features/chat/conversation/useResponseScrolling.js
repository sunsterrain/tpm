import { useRef, useEffect } from "react";

/** Keeps the chosen answer of a multi-model reply in view, and follows the user when they scroll sideways. */
export function useResponseScrolling({
  message,
  readOnly,
  responses,
  getGenerator,
  setExpandedResponses,
  generator,
  setLoading,
  setDeltaMessage,
  hasSearchMatchedResponseID,
  setHasSearchMatchedResponseID,
  searchMatchedResponseID,
  setHighlightedResponseID,
  setActiveResponseID,
  activeResponseID,
}) {
  const divRef = useRef(null);
  const scrollTimerRef = useRef(null);
  const isAutoScrollingRef = useRef(false);
  const primaryResponseIDRef = useRef(message.primaryResponseID);
  useEffect(() => {
    if (readOnly) return;
    const cleanups = [];
    for (const item of responses) {
      const generator = getGenerator(item.id);
      if (!generator || generator.isClosed()) continue;
      setExpandedResponses((previousRecord) => ({
        ...previousRecord,
        [item.id]: true,
      }));
      const handleStreamChunk = () => {
        setExpandedResponses((previousRecord) => ({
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
    const handleStreamChunk = (deltaMessage) => {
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
      hasSearchMatchedResponseID &&
      message.primaryResponseID &&
      !primaryResponseIDRef.current
    ) {
      setHasSearchMatchedResponseID(false);
    }
  }, [message.primaryResponseID, readOnly]);
  const hasSearchMatchedResponseIDRef = useRef(!!searchMatchedResponseID);
  useEffect(() => {
    if (hasSearchMatchedResponseIDRef.current) {
      hasSearchMatchedResponseIDRef.current = false;
      return;
    }
    if (hasSearchMatchedResponseID && message.primaryResponseID) {
      setHighlightedResponseID(message.primaryResponseID);
      setActiveResponseID(message.primaryResponseID);
      scrollToResponse(message.primaryResponseID);
    }
  }, [hasSearchMatchedResponseID, message.primaryResponseID]);
  useEffect(() => {
    if (searchMatchedResponseID) {
      if (!hasSearchMatchedResponseID) {
        hasSearchMatchedResponseIDRef.current = true;
        setHasSearchMatchedResponseID(true);
      }
      setActiveResponseID(searchMatchedResponseID);
      scrollToResponse(searchMatchedResponseID, {
        horizontalOnly: true,
        behavior: "auto",
      });
    }
  }, [searchMatchedResponseID]);
  const scrollToResponse = (
    highlightedResponseID,
    { horizontalOnly = false, behavior = "smooth" } = {},
  ) => {
    if (!highlightedResponseID) return;
    const tryScroll = (attemptsLeft) => {
      const elementById = document.getElementById("response-" + highlightedResponseID);
      if (!(elementById && elementById.getClientRects().length > 0)) {
        if (attemptsLeft > 0) {
          requestAnimationFrame(() => tryScroll(attemptsLeft - 1));
        }
        return;
      }
      if (divRef.current) {
        isAutoScrollingRef.current = true;
        const amount = elementById.offsetLeft - divRef.current.offsetLeft;
        const paddingLeft = Number(
          window
            .getComputedStyle(divRef.current, null)
            ?.getPropertyValue("padding-left")
            ?.replace("px", ""),
        );
        divRef.current.scrollTo({
          left: amount - paddingLeft - 10,
          behavior,
        });
        clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = setTimeout(() => {
          isAutoScrollingRef.current = false;
        }, 2e3);
      }
      if (horizontalOnly) return;
      const scrollContainer = document.querySelector('[data-element-id="chat-space-middle-part"]');
      if (scrollContainer) {
        const elements = elementById.querySelectorAll(
          '[data-element-id="response-block"][data-message-role="user"]',
        );
        const lastContentElement = elements[elements.length - 1];
        const contentElement =
          elementById.querySelector('[data-element-id="multi-response-content"]') || elementById;
        const scrollTop = scrollContainer.scrollTop;
        const rect = scrollContainer.getBoundingClientRect();
        const amount =
          scrollTop +
          ((lastContentElement || contentElement).getBoundingClientRect().top - rect.top) -
          128;
        const hasPrevious = Math.abs(scrollTop - amount) < 5;
        requestAnimationFrame(() => {
          scrollContainer.scrollTo({
            top: amount,
            behavior: hasPrevious ? "auto" : "smooth",
          });
        });
      }
    };
    tryScroll(5);
  };
  useEffect(() => {
    const current = divRef.current;
    if (!current) return;
    const handleScroll = () => {
      if (isAutoScrollingRef.current) return;
      const rect = current.getBoundingClientRect();
      const amount = rect.left + rect.width / 2;
      let highlightedResponseID = null;
      let closestDistance = 1 / 0;
      responses.forEach((item) => {
        const elementById = document.getElementById("response-" + item.id);
        if (elementById) {
          const rect = elementById.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - amount);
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
    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [responses, activeResponseID]);
  useEffect(() => {
    if (readOnly) return;
    const current = divRef.current;
    if (!current || searchMatchedResponseID) return;
    const paddingLeft = Number(
      window.getComputedStyle(current, null)?.getPropertyValue("padding-left")?.replace("px", ""),
    );
    const left = Math.min((current.scrollWidth - current.clientWidth) / 2, paddingLeft);
    current.scrollTo({
      left,
      behavior: "auto",
    });
  }, [readOnly]);
  return { divRef, scrollToResponse };
}
