import type { Dispatch, SetStateAction } from "react";
import { useRef, useLayoutEffect, useEffect } from "react";

const findScrollParent = (current: any) => {
  let parentElement = current?.parentElement;
  while (parentElement) {
    const { overflowY } = window.getComputedStyle(parentElement);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      parentElement.scrollHeight > parentElement.clientHeight
    )
      return parentElement;
    parentElement = parentElement.parentElement;
  }
  return document.scrollingElement;
};

/** Keeps the section in place on screen when the view changes, and moves the focus to the new step. */
export function useSecurityViewScroll({
  setProofKey,
  proofKey,
  hasJson,
}: {
  setProofKey: Dispatch<SetStateAction<string>>;
  proofKey: string;
  hasJson: boolean;
}) {
  const divRef = useRef<any>(null);
  const hasMountedRef = useRef(false);
  const sectionRef = useRef<any>(null);
  const sectionEndRef = useRef<any>(null);
  const topRef = useRef<any>(null);
  const showSecurityView = (nextView: string) => {
    topRef.current = sectionRef.current?.getBoundingClientRect().top ?? null;
    setProofKey(nextView);
  };
  useLayoutEffect(() => {
    const previousTop = topRef.current;
    topRef.current = null;
    if (previousTop === null || !sectionRef.current) return;
    const sectionEnd = sectionEndRef.current;
    const scrollParent = findScrollParent(sectionRef.current);
    if (sectionEnd) {
      sectionEnd.style.height = "0px";
    }
    const scrollTop = sectionRef.current.getBoundingClientRect().top - previousTop;
    if (Math.abs(scrollTop) < 1) return;
    const targetTop = scrollParent.scrollTop + scrollTop;
    const maxScroll = scrollParent.scrollHeight - scrollParent.clientHeight;
    if (sectionEnd && targetTop > maxScroll) {
      sectionEnd.style.height = `${Math.ceil(targetTop - maxScroll)}px`;
    }
    scrollParent.scrollTop = targetTop;
  }, [proofKey]);
  useEffect(() => {
    if (!hasJson) return;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const stepHeadingElement = divRef.current?.querySelector("[data-step-heading]");
    stepHeadingElement?.focus({
      preventScroll: true,
    });
    const rect = divRef.current?.getBoundingClientRect();
    if (!rect) return;
    const scrollParent = findScrollParent(divRef.current);
    const isDocumentScroll = scrollParent === document.scrollingElement;
    const top = isDocumentScroll ? 0 : scrollParent.getBoundingClientRect().top;
    const innerHeight = isDocumentScroll
      ? window.innerHeight
      : scrollParent.getBoundingClientRect().bottom;
    const scrollDistance = Math.min(rect.bottom + 16 - innerHeight, rect.top - top - 16);
    if (scrollDistance > 0) {
      scrollParent.scrollBy({
        top: scrollDistance,
        behavior: "smooth",
      });
    }
  }, [proofKey, hasJson]);
  return { divRef, sectionRef, sectionEndRef, showSecurityView };
}
