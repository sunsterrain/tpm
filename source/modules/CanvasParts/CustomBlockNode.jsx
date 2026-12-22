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
    static clone(value) {
      return new CustomBlockNode(value.__ids, value.__key);
    }
    static importDOM() {
      return null;
    }
    static importJSON(value) {
      return $createCustomBlockNode().updateFromJSON(value);
    }
    updateFromJSON(value) {
      return super.updateFromJSON(value).setIDs(value.ids);
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        ids: this.getIDs(),
      };
    }
    constructor(value = emptyCustomBlockData, value2) {
      super(value2);
      this.__ids = value;
    }
    createDOM(value) {
      let element = document.createElement("mark");
      addClassNamesToElement(element, value.theme.mark);
      this.__ids.length > 1 &&
        addClassNamesToElement(element, value.theme.markOverlap);
      return element;
    }
    updateDOM(value, value2, value3) {
      let __ids = value.__ids,
        __ids2 = this.__ids,
        length = __ids.length,
        length2 = __ids2.length,
        markOverlap = value3.theme.markOverlap;
      length !== length2 &&
        (length === 1
          ? length2 === 2 && addClassNamesToElement(value2, markOverlap)
          : length2 === 1 && removeClassNamesFromElement(value2, markOverlap));
      return false;
    }
    hasID(value) {
      return this.getIDs().includes(value);
    }
    getIDs() {
      return Array.from(this.getLatest().__ids);
    }
    setIDs(value) {
      let value2 = this.getWritable();
      value2.__ids = value;
      return value2;
    }
    addID(value) {
      let value2 = this.getWritable();
      return value2.__ids.includes(value)
        ? value2
        : value2.setIDs([...value2.__ids, value]);
    }
    deleteID(value) {
      let value2 = this.getWritable(),
        index = value2.__ids.indexOf(value);
      if (-1 === index) return value2;
      let array = Array.from(value2.__ids);
      array.splice(index, 1);
      return value2.setIDs(array);
    }
    insertNewAfter(value, value2 = true) {
      let $createCustomBlockNodeResult = $createCustomBlockNode(this.__ids);
      this.insertAfter($createCustomBlockNodeResult, value2);
      return $createCustomBlockNodeResult;
    }
    canInsertTextBefore() {
      return false;
    }
    canInsertTextAfter() {
      return false;
    }
    canBeEmpty() {
      return false;
    }
    isInline() {
      return true;
    }
    extractWithChild(value, element, value2) {
      if (!$isRangeSelection(element) || value2 === "html") return false;
      let anchor = element.anchor,
        focus = element.focus,
        value3 = anchor.getNode(),
        value4 = focus.getNode(),
        amount = element.isBackward()
          ? anchor.offset - focus.offset
          : focus.offset - anchor.offset;
      return (
        this.isParentOf(value3) &&
        this.isParentOf(value4) &&
        this.getTextContent().length === amount
      );
    }
    excludeFromCopy(value) {
      return value !== "clone";
    }
  };
}
