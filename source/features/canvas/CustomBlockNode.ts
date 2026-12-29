import { $applyNodeReplacement, $isRangeSelection, ElementNode } from "lexical";
import { addClassNamesToElement, removeClassNamesFromElement } from "@lexical/utils";
import { emptyCustomBlockData } from "./canvasHelpers.ts";
import type { LexicalUpdateJSON, SerializedElementNode, SerializedLexicalNode } from "lexical";

export function $createCustomBlockNode(ids = emptyCustomBlockData) {
  return $applyNodeReplacement(new CustomBlockNode(ids));
}

/** A marked stretch of text, carrying the ids of the marks that cover it. Saved as Lexical's "mark" type. */
export class CustomBlockNode extends (ElementNode as { new (...args: any[]): ElementNode }) {
  declare __ids: any;

  static getType() {
    return "mark";
  }
  static clone(writable: any) {
    return new CustomBlockNode(writable.__ids, writable.__key);
  }
  static importDOM() {
    return null;
  }
  static importJSON(
    serializedNode: LexicalUpdateJSON<SerializedElementNode<SerializedLexicalNode>>,
  ) {
    return $createCustomBlockNode().updateFromJSON(serializedNode);
  }
  updateFromJSON(serializedNode: any) {
    return super.updateFromJSON(serializedNode).setIDs(serializedNode.ids);
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      ids: this.getIDs(),
    };
  }
  constructor(ids = emptyCustomBlockData, key?: string) {
    super(key);
    this.__ids = ids;
  }
  createDOM(config: any) {
    const markElement = document.createElement("mark");
    addClassNamesToElement(markElement, config.theme.mark);
    if (this.__ids.length > 1) {
      addClassNamesToElement(markElement, config.theme.markOverlap);
    }
    return markElement;
  }
  updateDOM(writable: any, element: HTMLElement, config: any) {
    const previousIDs = writable.__ids;
    const currentIDs = this.__ids;
    const previousCount = previousIDs.length;
    const currentCount = currentIDs.length;
    const markOverlap = config.theme.markOverlap;
    if (previousCount !== currentCount) {
      if (previousCount === 1) {
        if (currentCount === 2) {
          addClassNamesToElement(element, markOverlap);
        }
      } else if (currentCount === 1) {
        removeClassNamesFromElement(element, markOverlap);
      }
    }
    return false;
  }
  hasID(id: string) {
    return this.getIDs().includes(id);
  }
  getIDs() {
    return Array.from(this.getLatest().__ids);
  }
  setIDs(ids: unknown[]) {
    const writable = this.getWritable();
    writable.__ids = ids;
    return writable;
  }
  addID(id: string) {
    const writable = this.getWritable();
    return writable.__ids.includes(id) ? writable : writable.setIDs([...writable.__ids, id]);
  }
  deleteID(id: string) {
    const writable = this.getWritable();
    const index = writable.__ids.indexOf(id);
    if (index === -1) return writable;
    const remainingIDs = Array.from(writable.__ids);
    remainingIDs.splice(index, 1);
    return writable.setIDs(remainingIDs);
  }
  insertNewAfter(selection: any, restoreSelection = true) {
    const customBlockNode = $createCustomBlockNode(this.__ids);
    this.insertAfter(customBlockNode, restoreSelection);
    return customBlockNode;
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
  extractWithChild(child: any, element: any, destination: any) {
    if (!$isRangeSelection(element) || destination === "html") return false;
    const anchor = element.anchor;
    const focus = element.focus;
    const anchorNode = anchor.getNode();
    const focusNode = focus.getNode();
    const selectedLength = element.isBackward()
      ? anchor.offset - focus.offset
      : focus.offset - anchor.offset;
    return (
      this.isParentOf(anchorNode) &&
      this.isParentOf(focusNode) &&
      this.getTextContent().length === selectedLength
    );
  }
  excludeFromCopy(destination: any) {
    return destination !== "clone";
  }
}
