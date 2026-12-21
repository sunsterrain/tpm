import {
  useLexicalComposerContext,
  $getSelection,
  $isRangeSelection,
  mergeRegister,
} from "../Canvas.jsx";
import * as React from "react";
import * as ReactDom from "react-dom";
export const EditorRefView = ({ editorRef, children }) => {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    [state, setState] = React.useState(!1),
    divRef = React.useRef(null),
    handleSelectionchange = React.useCallback(() => {
      lexicalComposerContext.getEditorState().read(() => {
        setState(!1);
        if (lexicalComposerContext.isComposing()) return;
        let node = $getSelection(),
          value = window.getSelection(),
          element = lexicalComposerContext.getRootElement();
        if (
          null !== value &&
          (!$isRangeSelection(node) ||
            null === element ||
            !element.contains(value.anchorNode))
        )
          return void setState(!1);
        if (!$isRangeSelection(node)) return;
        let replaced = node.getTextContent().replace(/\n/g, "");
        node.isCollapsed() || "" === replaced || setState(!0);
      });
    }, [lexicalComposerContext]),
    callback = React.useCallback(() => {
      divRef?.current &&
        editorRef.current &&
        lexicalComposerContext.read(() => {
          let value = $getSelection().isBackward(),
            rect = editorRef.current.getBoundingClientRect(),
            rect2 = divRef.current.getBoundingClientRect(),
            value2 = window.getSelection();
          if (!value2 || 0 === value2.rangeCount) return;
          let list = value2.getRangeAt(0).getClientRects();
          if (!list.length) return;
          let listEntry = value ? list[0] : list[list.length - 1];
          if (!listEntry) return;
          let amount = (value ? listEntry.left : listEntry.right) - rect.left,
            amount2 = value
              ? listEntry.top - rect.top - 30
              : listEntry.bottom - rect.top + 10;
          amount + rect2.width > rect.width &&
            (amount = rect.width - rect2.width);
          amount2 + rect2.height > rect.height &&
            (amount2 = listEntry.top - rect.top - rect2.height);
          amount2 < 0 && (amount2 = 40);
          divRef.current.style.transform = `translate(${amount}px, ${amount2}px)`;
        });
    }, [lexicalComposerContext, editorRef]);
  return (React.useEffect(() => {
    document.addEventListener("selectionchange", handleSelectionchange);
    return () => {
      document.removeEventListener("selectionchange", handleSelectionchange);
    };
  }, [handleSelectionchange]),
  React.useEffect(
    () =>
      mergeRegister(
        lexicalComposerContext.registerUpdateListener(() => {
          handleSelectionchange();
        }),
        lexicalComposerContext.registerRootListener(() => {
          null === lexicalComposerContext.getRootElement() && setState(!1);
        }),
      ),
    [lexicalComposerContext, handleSelectionchange],
  ),
  React.useEffect(() => {
    if (state) {
      callback();
      return lexicalComposerContext.registerUpdateListener(() => {
        callback();
      });
    }
  }, [lexicalComposerContext, state, callback]),
  React.useEffect(() => {
    if (!divRef?.current || !state) return;
    let handleMousemove = (event) => {
        if (
          divRef?.current &&
          (1 === event.buttons || 3 === event.buttons) &&
          "none" !== divRef.current.style.pointerEvents
        ) {
          let clientX = event.clientX,
            clientY = event.clientY,
            value = document.elementFromPoint(clientX, clientY);
          divRef.current.contains(value) ||
            (divRef.current.style.pointerEvents = "none");
        }
      },
      handleMouseup = () => {
        divRef?.current &&
          "auto" !== divRef.current.style.pointerEvents &&
          (divRef.current.style.pointerEvents = "auto");
      };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [state]),
  state && editorRef.current)
    ? (0, ReactDom.createPortal)(
        <div ref={divRef} className="absolute z-10 top-0 start-0">
          {children}
        </div>,
        editorRef.current,
      )
    : null;
};
