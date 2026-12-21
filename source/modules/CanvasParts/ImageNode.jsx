import { DecoratorNode, uc, convertMarkdownImage } from "../Canvas.jsx";
import { ImageAltTextToggle } from "../chat/ImageAltTextToggle.jsx";
export function createImageNode() {
  return class ImageNode extends DecoratorNode {
    constructor(e, t, n) {
      super(n);
      this.__src = e;
      this.__altText = t;
    }
    static getType() {
      return "image";
    }
    static clone(e) {
      return new ImageNode(e.__src, e.__altText, e.__key);
    }
    static importJSON(e) {
      let { altText, src } = e;
      return uc({
        altText,
        src,
      });
    }
    exportDOM() {
      let e = document.createElement("img");
      e.setAttribute("src", this.__src);
      e.setAttribute("alt", this.__altText);
      return {
        element: e,
      };
    }
    static importDOM() {
      return {
        img: (e) => ({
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
    createDOM(e) {
      let t = document.createElement("span"),
        image = e.theme.image;
      void 0 !== image && (t.className = image);
      return t;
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
