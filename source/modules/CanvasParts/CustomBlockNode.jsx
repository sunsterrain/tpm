import {
  ElementNode,
  $createCustomBlockNode,
  emptyCustomBlockData,
  addClassNamesToElement,
  removeClassNamesFromElement,
  $isRangeSelection,
} from "../Canvas.jsx";
export function createCustomBlockNode() {
  return class CustomBlockNode extends ElementNode {
    static getType() {
      return "mark";
    }
    static clone(e) {
      return new CustomBlockNode(e.__ids, e.__key);
    }
    static importDOM() {
      return null;
    }
    static importJSON(e) {
      return $createCustomBlockNode().updateFromJSON(e);
    }
    updateFromJSON(e) {
      return super.updateFromJSON(e).setIDs(e.ids);
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        ids: this.getIDs(),
      };
    }
    constructor(e = emptyCustomBlockData, t) {
      super(t);
      this.__ids = e;
    }
    createDOM(e) {
      let t = document.createElement("mark");
      addClassNamesToElement(t, e.theme.mark);
      this.__ids.length > 1 && addClassNamesToElement(t, e.theme.markOverlap);
      return t;
    }
    updateDOM(e, t, n) {
      let __ids = e.__ids,
        __ids2 = this.__ids,
        l = __ids.length,
        o = __ids2.length,
        markOverlap = n.theme.markOverlap;
      l !== o &&
        (1 === l
          ? 2 === o && addClassNamesToElement(t, markOverlap)
          : 1 === o && removeClassNamesFromElement(t, markOverlap));
      return !1;
    }
    hasID(e) {
      return this.getIDs().includes(e);
    }
    getIDs() {
      return Array.from(this.getLatest().__ids);
    }
    setIDs(e) {
      let t = this.getWritable();
      t.__ids = e;
      return t;
    }
    addID(e) {
      let t = this.getWritable();
      return t.__ids.includes(e) ? t : t.setIDs([...t.__ids, e]);
    }
    deleteID(e) {
      let t = this.getWritable(),
        n = t.__ids.indexOf(e);
      if (-1 === n) return t;
      let r = Array.from(t.__ids);
      r.splice(n, 1);
      return t.setIDs(r);
    }
    insertNewAfter(e, t = !0) {
      let n = $createCustomBlockNode(this.__ids);
      this.insertAfter(n, t);
      return n;
    }
    canInsertTextBefore() {
      return !1;
    }
    canInsertTextAfter() {
      return !1;
    }
    canBeEmpty() {
      return !1;
    }
    isInline() {
      return !0;
    }
    extractWithChild(e, t, n) {
      if (!$isRangeSelection(t) || "html" === n) return !1;
      let anchor = t.anchor,
        focus = t.focus,
        l = anchor.getNode(),
        o = focus.getNode(),
        s = t.isBackward()
          ? anchor.offset - focus.offset
          : focus.offset - anchor.offset;
      return (
        this.isParentOf(l) &&
        this.isParentOf(o) &&
        this.getTextContent().length === s
      );
    }
    excludeFromCopy(e) {
      return "clone" !== e;
    }
  };
}
