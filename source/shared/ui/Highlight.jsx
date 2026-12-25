import { PrismAsyncLight } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "../../application/useTheme.js";

export const languages = [
  ...(PrismAsyncLight.supportedLanguages || []),
  "html",
  "js",
  "ts",
];

export function Highlight(props) {
  const { isDarkMode } = useTheme();
  return (
    <PrismAsyncLight
      dir="ltr"
      customStyle={{
        lineHeight: "1.25em",
        fontSize: "0.875em",
      }}
      codeTagProps={{
        style: {
          lineHeight: "inherit",
          fontSize: "inherit",
        },
      }}
      style={isDarkMode ? oneDark : oneLight}
      {...props}
    />
  );
}
