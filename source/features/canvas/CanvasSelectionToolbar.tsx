import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $getSelection, $isRangeSelection } from "lexical";
import { mergeRegister } from "@lexical/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Box } from "../../shared/ui/Box.tsx";
import type { ReactNode, RefObject } from "react";

export const CanvasSelectionToolbar = ({
  editorRef,
  children,
}: {
  editorRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}) => {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const [isVisible, setIsVisible] = useState(false);
  const divRef = useRef<HTMLElement | null>(null);
  const handleSelectionchange = useCallback(() => {
    lexicalComposerContext.getEditorState().read(() => {
      setIsVisible(false);
      if (lexicalComposerContext.isComposing()) return;
      const currentSelection = $getSelection();
      const selection = window.getSelection();
      const rootElement = lexicalComposerContext.getRootElement();
      if (
        selection !== null &&
        (!$isRangeSelection(currentSelection) ||
          rootElement === null ||
          !rootElement.contains(selection.anchorNode))
      ) {
        setIsVisible(false);
        return;
      }
      if (!$isRangeSelection(currentSelection)) return;
      const selectedText = currentSelection.getTextContent().replace(/\n/g, "");
      if (!(currentSelection.isCollapsed() || selectedText === "")) {
        setIsVisible(true);
      }
    });
  }, [lexicalComposerContext]);
  const updatePosition = useCallback(() => {
    if (divRef?.current && editorRef.current) {
      lexicalComposerContext.read(() => {
        const isBackward = $getSelection()!.isBackward();
        const rect = editorRef.current!.getBoundingClientRect();
        const toolbarRect = divRef.current!.getBoundingClientRect();
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        const clientRects = selection.getRangeAt(0).getClientRects();
        if (!clientRects.length) return;
        const listEntry = isBackward ? clientRects[0] : clientRects[clientRects.length - 1];
        if (!listEntry) return;
        let toolbarLeft = (isBackward ? listEntry.left : listEntry.right) - rect.left;
        let toolbarTop = isBackward
          ? listEntry.top - rect.top - 30
          : listEntry.bottom - rect.top + 10;
        if (toolbarLeft + toolbarRect.width > rect.width) {
          toolbarLeft = rect.width - toolbarRect.width;
        }
        if (toolbarTop + toolbarRect.height > rect.height) {
          toolbarTop = listEntry.top - rect.top - toolbarRect.height;
        }
        if (toolbarTop < 0) {
          toolbarTop = 40;
        }
        divRef.current!.style.transform = `translate(${toolbarLeft}px, ${toolbarTop}px)`;
      });
    }
  }, [lexicalComposerContext, editorRef]);
  useEffect(() => {
    document.addEventListener("selectionchange", handleSelectionchange);
    return () => {
      document.removeEventListener("selectionchange", handleSelectionchange);
    };
  }, [handleSelectionchange]);
  useEffect(
    () =>
      mergeRegister(
        lexicalComposerContext.registerUpdateListener(() => {
          handleSelectionchange();
        }),
        lexicalComposerContext.registerRootListener(() => {
          if (lexicalComposerContext.getRootElement() === null) {
            setIsVisible(false);
          }
        }),
      ),
    [lexicalComposerContext, handleSelectionchange],
  );
  useEffect(() => {
    if (isVisible) {
      updatePosition();
      return lexicalComposerContext.registerUpdateListener(() => {
        updatePosition();
      });
    }
  }, [lexicalComposerContext, isVisible, updatePosition]);
  useEffect(() => {
    if (!divRef?.current || !isVisible) return;
    const handleMousemove = (event: MouseEvent) => {
      if (
        divRef?.current &&
        (event.buttons === 1 || event.buttons === 3) &&
        divRef.current.style.pointerEvents !== "none"
      ) {
        const clientX = event.clientX;
        const clientY = event.clientY;
        const elementAtPointer = document.elementFromPoint(clientX, clientY);
        if (!divRef.current.contains(elementAtPointer)) {
          divRef.current.style.pointerEvents = "none";
        }
      }
    };
    const handleMouseup = () => {
      if (divRef?.current && divRef.current.style.pointerEvents !== "auto") {
        divRef.current.style.pointerEvents = "auto";
      }
    };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [isVisible]);
  return isVisible && editorRef.current
    ? createPortal(
        <Box ref={divRef} edges="topStart" position="absolute" layer="10">
          {children}
        </Box>,
        editorRef.current,
      )
    : null;
};
