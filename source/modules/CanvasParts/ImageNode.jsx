import {
  DecoratorNode,
  createImageNode2,
  convertMarkdownImage,
} from "../Canvas.jsx";
import { ImageAltTextToggle } from "../chat/ImageAltTextToggle.jsx";
export function createImageNode() {
  return class ImageNode extends DecoratorNode {
    constructor(value, value2, value3) {
      super(value3);
      this.__src = value;
      this.__altText = value2;
    }
    static getType() {
      return "image";
    }
    static clone(value) {
      return new ImageNode(value.__src, value.__altText, value.__key);
    }
    static importJSON(value) {
      const { altText, src } = value;
      return createImageNode2({
        altText,
        src,
      });
    }
    exportDOM() {
      const element = document.createElement("img");
      element.setAttribute("src", this.__src);
      element.setAttribute("alt", this.__altText);
      return {
        element,
      };
    }
    static importDOM() {
      return {
        img: (value) => ({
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
    createDOM(value) {
      const element = document.createElement("span");
      const image = value.theme.image;
      if (image !== undefined) {
        element.className = image;
      }
      return element;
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
