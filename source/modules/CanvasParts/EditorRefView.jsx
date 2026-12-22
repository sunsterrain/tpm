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
    [flag, setFlag] = React.useState(false),
    divRef = React.useRef(null),
    handleSelectionchange = React.useCallback(() => {
      lexicalComposerContext.getEditorState().read(() => {
        setFlag(false);
        if (lexicalComposerContext.isComposing()) return;
        let node = $getSelection(),
          value = window.getSelection(),
          element = lexicalComposerContext.getRootElement();
        if (
          value !== null &&
          (!$isRangeSelection(node) ||
            element === null ||
            !element.contains(value.anchorNode))
        )
          return void setFlag(false);
        if (!$isRangeSelection(node)) return;
        let replaced = node.getTextContent().replace(/\n/g, "");
        node.isCollapsed() || replaced === "" || setFlag(true);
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
          if (!value2 || value2.rangeCount === 0) return;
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
          lexicalComposerContext.getRootElement() === null && setFlag(false);
        }),
      ),
    [lexicalComposerContext, handleSelectionchange],
  ),
  React.useEffect(() => {
    if (flag) {
      callback();
      return lexicalComposerContext.registerUpdateListener(() => {
        callback();
      });
    }
  }, [lexicalComposerContext, flag, callback]),
  React.useEffect(() => {
    if (!divRef?.current || !flag) return;
    let handleMousemove = (event) => {
        if (
          divRef?.current &&
          (event.buttons === 1 || event.buttons === 3) &&
          divRef.current.style.pointerEvents !== "none"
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
          divRef.current.style.pointerEvents !== "auto" &&
          (divRef.current.style.pointerEvents = "auto");
      };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [flag]),
  flag && editorRef.current)
    ? (0, ReactDom.createPortal)(
        <div ref={divRef} className="absolute z-10 top-0 start-0">
          {children}
        </div>,
        editorRef.current,
      )
    : null;
};
