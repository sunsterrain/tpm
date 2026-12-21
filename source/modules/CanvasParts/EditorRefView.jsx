import { useLexicalComposerContext, $getSelection, $isRangeSelection, mergeRegister } from "../Canvas.jsx";
import * as React from "react";
import * as ReactDom from "react-dom";
export const EditorRefView = ({
  editorRef,
  children
}) => {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    [i, l] = (0, React.useState)(!1),
    divRef = (0, React.useRef)(null),
    s = (0, React.useCallback)(() => {
      lexicalComposerContext.getEditorState().read(() => {
        if (l(!1), lexicalComposerContext.isComposing()) return;
        let e = $getSelection(),
          t = window.getSelection(),
          n = lexicalComposerContext.getRootElement();
        if (null !== t && (!$isRangeSelection(e) || null === n || !n.contains(t.anchorNode))) return void l(!1);
        if (!$isRangeSelection(e)) return;
        let i = e.getTextContent().replace(/\n/g, "");
        e.isCollapsed() || "" === i || l(!0);
      });
    }, [lexicalComposerContext]),
    a = (0, React.useCallback)(() => {
      divRef?.current && editorRef.current && lexicalComposerContext.read(() => {
        let t = $getSelection().isBackward(),
          n = editorRef.current.getBoundingClientRect(),
          r = divRef.current.getBoundingClientRect(),
          i = window.getSelection();
        if (!i || 0 === i.rangeCount) return;
        let l = i.getRangeAt(0).getClientRects();
        if (!l.length) return;
        let s = t ? l[0] : l[l.length - 1];
        if (!s) return;
        let a = (t ? s.left : s.right) - n.left,
          u = t ? s.top - n.top - 30 : s.bottom - n.top + 10;
        a + r.width > n.width && (a = n.width - r.width), u + r.height > n.height && (u = s.top - n.top - r.height), u < 0 && (u = 40), divRef.current.style.transform = `translate(${a}px, ${u}px)`;
      });
    }, [lexicalComposerContext, editorRef]);
  return ((0, React.useEffect)(() => (document.addEventListener("selectionchange", s), () => {
    document.removeEventListener("selectionchange", s);
  }), [s]), (0, React.useEffect)(() => mergeRegister(lexicalComposerContext.registerUpdateListener(() => {
    s();
  }), lexicalComposerContext.registerRootListener(() => {
    null === lexicalComposerContext.getRootElement() && l(!1);
  })), [lexicalComposerContext, s]), (0, React.useEffect)(() => {
    if (i) return a(), lexicalComposerContext.registerUpdateListener(() => {
      a();
    });
  }, [lexicalComposerContext, i, a]), (0, React.useEffect)(() => {
    if (!divRef?.current || !i) return;
    let e = e => {
        if (divRef?.current && (1 === e.buttons || 3 === e.buttons) && "none" !== divRef.current.style.pointerEvents) {
          let clientX = e.clientX,
            clientY = e.clientY,
            r = document.elementFromPoint(clientX, clientY);
          divRef.current.contains(r) || (divRef.current.style.pointerEvents = "none");
        }
      },
      t = () => {
        divRef?.current && "auto" !== divRef.current.style.pointerEvents && (divRef.current.style.pointerEvents = "auto");
      };
    return document.addEventListener("mousemove", e), document.addEventListener("mouseup", t), () => {
      document.removeEventListener("mousemove", e), document.removeEventListener("mouseup", t);
    };
  }, [i]), i && editorRef.current) ? (0, ReactDom.createPortal)(<div ref={divRef} className={"absolute z-10 top-0 start-0"}>
          {children}
        </div>, editorRef.current) : null;
};
