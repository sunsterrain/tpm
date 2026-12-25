import { DecoratorNode } from "lexical";
import { createImageNode2, convertMarkdownImage } from "./Canvas.jsx";
import { ImageAltTextToggle } from "../chat/conversation/ImageAltTextToggle.jsx";

export function createImageNode() {
  return class ImageNode extends DecoratorNode {
    constructor(src, altText, key) {
      super(key);
      this.__src = src;
      this.__altText = altText;
    }
    static getType() {
      return "image";
    }
    static clone(node) {
      return new ImageNode(node.__src, node.__altText, node.__key);
    }
    static importJSON(serializedNode) {
      const { altText, src } = serializedNode;
      return createImageNode2({
        altText,
        src,
      });
    }
    exportDOM() {
      const imgElement = document.createElement("img");
      imgElement.setAttribute("src", this.__src);
      imgElement.setAttribute("alt", this.__altText);
      return {
        element: imgElement,
      };
    }
    static importDOM() {
      return {
        img: (element) => ({
          conversion: convertMarkdownImage,
          priority: 0,
        }),
      };
    }
    exportJSON() {
      return {
        altText: this.getAltText(),
        src: this.getSrc(),
        type: "image",
        version: 1,
      };
    }
    createDOM(config) {
      const spanElement = document.createElement("span");
      const image = config.theme.image;
      if (image !== undefined) {
        spanElement.className = image;
      }
      return spanElement;
    }
    updateDOM() {
      return false;
    }
    getSrc() {
      return this.__src;
    }
    getAltText() {
      return this.__altText;
    }
    decorate() {
      return <ImageAltTextToggle src={this.__src} alt={this.__altText} />;
    }
  };
}
