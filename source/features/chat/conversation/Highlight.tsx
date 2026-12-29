import type { ReactNode } from "react";
import { PrismAsyncLight } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "../../../application/useTheme.ts";

export const languages = [...(PrismAsyncLight.supportedLanguages || []), "html", "js", "ts"];

interface HighlightProps {
  children?: ReactNode;
  language: string | undefined;
  customStyle?: any;
  showLineNumbers?: boolean;
  wrapLongLines?: boolean;
  lineNumberStyle?:
    | { minWidth: string; textIndent: number }
    | { boxSizing: string; minWidth: string; textIndent: number };
  lineProps?:
    | { style: { display: string; paddingLeft: string; textIndent: string; overflowWrap: string } }
    | { style: { display: string; paddingLeft: string; textIndent: string } };
  className?: string;
}

export function Highlight(props: HighlightProps) {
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
