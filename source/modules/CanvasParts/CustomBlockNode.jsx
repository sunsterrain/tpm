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
    static clone(writable) {
      return new CustomBlockNode(writable.__ids, writable.__key);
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
      const element = document.createElement("mark");
      addClassNamesToElement(element, value.theme.mark);
      if (this.__ids.length > 1) {
        addClassNamesToElement(element, value.theme.markOverlap);
      }
      return element;
    }
    updateDOM(writable, value2, value3) {
      const __ids = writable.__ids;
      const __ids2 = this.__ids;
      const length = __ids.length;
      const length2 = __ids2.length;
      const markOverlap = value3.theme.markOverlap;
      if (length !== length2) {
        if (length === 1) {
          if (length2 === 2) {
            addClassNamesToElement(value2, markOverlap);
          }
        } else if (length2 === 1) {
          removeClassNamesFromElement(value2, markOverlap);
        }
      }
      return false;
    }
    hasID(id) {
      return this.getIDs().includes(id);
    }
    getIDs() {
      return Array.from(this.getLatest().__ids);
    }
    setIDs(ids) {
      const writable = this.getWritable();
      writable.__ids = ids;
      return writable;
    }
    addID(id) {
      const writable = this.getWritable();
      return writable.__ids.includes(id)
        ? writable
        : writable.setIDs([...writable.__ids, id]);
    }
    deleteID(value) {
      const writable = this.getWritable();
      const index = writable.__ids.indexOf(value);
      if (index === -1) return writable;
      const array = Array.from(writable.__ids);
      array.splice(index, 1);
      return writable.setIDs(array);
    }
    insertNewAfter(value, value2 = true) {
      const $createCustomBlockNodeResult = $createCustomBlockNode(this.__ids);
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
      const anchor = element.anchor;
      const focus = element.focus;
      const node = anchor.getNode();
      const node2 = focus.getNode();
      const amount = element.isBackward()
        ? anchor.offset - focus.offset
        : focus.offset - anchor.offset;
      return (
        this.isParentOf(node) &&
        this.isParentOf(node2) &&
        this.getTextContent().length === amount
      );
    }
    excludeFromCopy(value) {
      return value !== "clone";
    }
  };
}
