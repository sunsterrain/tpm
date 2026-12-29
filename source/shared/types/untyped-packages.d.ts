// The parts this app uses of packages that ship without TypeScript types.

declare module "js-cookie" {
  const Cookies: {
    get(name: string): string | undefined;
    set(name: string, value: string, options?: Record<string, any>): void;
    remove(name: string, options?: Record<string, any>): void;
  };
  export default Cookies;
}

declare module "color-hash" {
  export default class ColorHash {
    constructor(options?: Record<string, any>);
    hex(text: string): string;
  }
}

declare module "md5" {
  export default function md5(text: string): string;
}

declare module "ua-parser-js" {
  export default class UAParser {
    constructor(userAgent?: string);
    getOS(): { name?: string; version?: string };
    getBrowser(): { name?: string; version?: string };
    getDevice(): { type?: string; model?: string; vendor?: string };
  }
}

declare module "crypto-js/aes" {
  const AES: {
    encrypt(text: string, passphrase: string): { toString(): string };
    decrypt(text: string, passphrase: string): { toString(encoding: any): string };
  };
  export default AES;
}

declare module "crypto-js/enc-utf8" {
  const utf8: any;
  export default utf8;
}

declare module "crypto-js/enc-hex" {
  const hex: any;
  export default hex;
}

declare module "crypto-js/sha256" {
  export default function sha256(text: string): { toString(encoding?: any): string };
}

declare module "lodash" {
  const lodash: {
    sortBy<Item>(items: Item[], ...getValues: Array<(item: Item) => unknown>): Item[];
    maxBy<Item>(items: Item[], getValue: (item: Item) => number): Item | undefined;
    [name: string]: any;
  };
  export default lodash;
}

declare module "js-yaml";
declare module "mammoth/mammoth.browser";
declare module "jmespath";
declare module "lodash/merge";
declare module "lodash/omit";
declare module "auth-header";

declare module "qrcode";
declare module "react-color";
declare module "react-dom";
declare module "react-dom/server";
declare module "react-syntax-highlighter";
declare module "react-syntax-highlighter/dist/esm/styles/prism";
declare module "react-dom/client";
declare module "lodash/capitalize";
declare module "lodash/debounce";
declare module "lodash/pick";
declare module "lodash/range";
declare module "lodash/snakeCase";
declare module "lodash/sortBy";
declare module "lodash/uniqBy";
