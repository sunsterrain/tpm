import {
  useLexicalComposerContext,
  $getSelection,
  $isRangeSelection,
  mergeRegister,
} from "../Canvas.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
export const CanvasSelectionToolbar = ({ editorRef, children }) => {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const [flag, setFlag] = useState(false);
  const divRef = useRef(null);
  const handleSelectionchange = useCallback(() => {
    lexicalComposerContext.getEditorState().read(() => {
      setFlag(false);
      if (lexicalComposerContext.isComposing()) return;
      const node = $getSelection();
      const selection = window.getSelection();
      const element = lexicalComposerContext.getRootElement();
      if (
        selection !== null &&
        (!$isRangeSelection(node) ||
          element === null ||
          !element.contains(selection.anchorNode))
      ) {
        setFlag(false);
        return;
      }
      if (!$isRangeSelection(node)) return;
      const replaced = node.getTextContent().replace(/\n/g, "");
      if (!(node.isCollapsed() || replaced === "")) {
        setFlag(true);
      }
    });
  }, [lexicalComposerContext]);
  const callback = useCallback(() => {
    if (divRef?.current && editorRef.current) {
      lexicalComposerContext.read(() => {
        const value = $getSelection().isBackward();
        const rect = editorRef.current.getBoundingClientRect();
        const rect2 = divRef.current.getBoundingClientRect();
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        const list = selection.getRangeAt(0).getClientRects();
        if (!list.length) return;
        const listEntry = value ? list[0] : list[list.length - 1];
        if (!listEntry) return;
        let amount = (value ? listEntry.left : listEntry.right) - rect.left;
        let height = value
          ? listEntry.top - rect.top - 30
          : listEntry.bottom - rect.top + 10;
        if (amount + rect2.width > rect.width) {
          amount = rect.width - rect2.width;
        }
        if (height + rect2.height > rect.height) {
          height = listEntry.top - rect.top - rect2.height;
        }
        if (height < 0) {
          height = 40;
        }
        divRef.current.style.transform = `translate(${amount}px, ${height}px)`;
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
            setFlag(false);
          }
        }),
      ),
    [lexicalComposerContext, handleSelectionchange],
  );
  useEffect(() => {
    if (flag) {
      callback();
      return lexicalComposerContext.registerUpdateListener(() => {
        callback();
      });
    }
  }, [lexicalComposerContext, flag, callback]);
  useEffect(() => {
    if (!divRef?.current || !flag) return;
    const handleMousemove = (event) => {
      if (
        divRef?.current &&
        (event.buttons === 1 || event.buttons === 3) &&
        divRef.current.style.pointerEvents !== "none"
      ) {
        const clientX = event.clientX;
        const clientY = event.clientY;
        const value = document.elementFromPoint(clientX, clientY);
        if (!divRef.current.contains(value)) {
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
  }, [flag]);
  return flag && editorRef.current
    ? createPortal(
        <div ref={divRef} className="absolute z-10 top-0 start-0">
          {children}
        </div>,
        editorRef.current,
      )
    : null;
};
