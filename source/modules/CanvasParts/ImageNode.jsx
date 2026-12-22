import { DecoratorNode, uc, convertMarkdownImage } from "../Canvas.jsx";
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
      let { altText, src } = value;
      return uc({
        altText,
        src,
      });
    }
    exportDOM() {
      let element = document.createElement("img");
      element.setAttribute("src", this.__src);
      element.setAttribute("alt", this.__altText);
      return {
        element: element,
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
      let element = document.createElement("span"),
        image = value.theme.image;
      image !== undefined && (element.className = image);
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
