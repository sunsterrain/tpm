import { ElementNode, $isRangeSelection } from "lexical";
import {
  addClassNamesToElement,
  removeClassNamesFromElement,
} from "@lexical/utils";
import { emptyCustomBlockData } from "./canvasHelpers.js";
import { $createCustomBlockNode } from "./Canvas.jsx";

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
    static importJSON(serializedNode) {
      return $createCustomBlockNode().updateFromJSON(serializedNode);
    }
    updateFromJSON(serializedNode) {
      return super.updateFromJSON(serializedNode).setIDs(serializedNode.ids);
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        ids: this.getIDs(),
      };
    }
    constructor(ids = emptyCustomBlockData, key) {
      super(key);
      this.__ids = ids;
    }
    createDOM(config) {
      const markElement = document.createElement("mark");
      addClassNamesToElement(markElement, config.theme.mark);
      if (this.__ids.length > 1) {
        addClassNamesToElement(markElement, config.theme.markOverlap);
      }
      return markElement;
    }
    updateDOM(writable, element, config) {
      const __ids = writable.__ids;
      const __ids2 = this.__ids;
      const length = __ids.length;
      const length2 = __ids2.length;
      const markOverlap = config.theme.markOverlap;
      if (length !== length2) {
        if (length === 1) {
          if (length2 === 2) {
            addClassNamesToElement(element, markOverlap);
          }
        } else if (length2 === 1) {
          removeClassNamesFromElement(element, markOverlap);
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
    deleteID(id) {
      const writable = this.getWritable();
      const index = writable.__ids.indexOf(id);
      if (index === -1) return writable;
      const array = Array.from(writable.__ids);
      array.splice(index, 1);
      return writable.setIDs(array);
    }
    insertNewAfter(selection, restoreSelection = true) {
      const $createCustomBlockNodeResult = $createCustomBlockNode(this.__ids);
      this.insertAfter($createCustomBlockNodeResult, restoreSelection);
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
    extractWithChild(child, element, destination) {
      if (!$isRangeSelection(element) || destination === "html") return false;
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
    excludeFromCopy(destination) {
      return destination !== "clone";
    }
  };
}
