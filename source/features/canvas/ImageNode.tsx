import { $applyNodeReplacement, DecoratorNode } from "lexical";
import { ImageAltTextToggle } from "../chat/conversation/ImageAltTextToggle.tsx";

interface $createImageNodeInput {
  altText: any;
  src: string;
  key?: any;
}

/** @param {{ altText: any, src: any, key?: any }} image */
export function $createImageNode({ altText, src, key }: $createImageNodeInput) {
  return $applyNodeReplacement(new ImageNode(src, altText, key));
}

/** Turns a pasted `<img>` into an image in the editor. */
export function convertMarkdownImage({ alt, src }: { alt?: string | null | undefined; src?: any }) {
  return { node: $createImageNode({ altText: alt, src }) };
}

/** An image inside the editor. */
export class ImageNode extends (DecoratorNode as {
  new (...args: any[]): DecoratorNode<any>;
}) {
  declare __src: string;
  declare __altText: string;

  constructor(src: string, altText: any, key: any) {
    super(key);
    this.__src = src;
    this.__altText = altText;
  }
  static getType() {
    return "image";
  }
  static clone(node: any) {
    return new ImageNode(node.__src, node.__altText, node.__key);
  }
  static importJSON(serializedNode: { altText: any; src: string }) {
    const { altText, src } = serializedNode;
    return $createImageNode({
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
      img: (element: any) => ({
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
  createDOM(config: any) {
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
}
