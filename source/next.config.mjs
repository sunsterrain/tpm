import { dirname } from "node:path";
export default {
  output: "export",
  devIndicators: false,
  turbopack: { root: dirname(import.meta.dirname) },
};
