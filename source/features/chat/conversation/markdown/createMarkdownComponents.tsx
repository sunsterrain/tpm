import { Text } from "../../../../shared/ui/Text.tsx";
import { Box } from "../../../../shared/ui/Box.tsx";
import { DownloadDocumentIcon } from "../../../../shared/icons/DownloadDocumentIcon.tsx";
import { topLevelDomains } from "./topLevelDomains.ts";
import { CodeBlock, MermaidDiagram } from "../CodeBlock.tsx";
import { ImageAltTextToggle } from "../ImageAltTextToggle.tsx";
import { ImageContentBlock } from "../ImageContentBlock.tsx";
import {
  TM_ATTACHMENT_HASH_PREFIX,
  TM_ATTACHMENT_URL_PREFIX,
} from "../../../../shared/constants/ApplicationConstants.ts";
import { AdminDomainCheck } from "../../../account/AdminDomainCheck.tsx";
import { TableViewerDialog } from "../TableViewerDialog.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { languages, Highlight } from "../Highlight.tsx";
import {
  CitationPill,
  ColorSwatch,
  DownloadPill,
  InlineCodeText,
} from "./createMarkdownComponentsElements.tsx";
import type { ComponentProps, ReactNode } from "react";

type LocalInput = Omit<
  WithDefaults<ComponentProps<typeof TableViewerDialog>, "className" | "children">,
  "node" | "inline" | "className" | "children"
> & {
  node: any;
  inline: boolean;
  className: string;
  children: ReactNode;
};

type LiInput = Omit<ComponentProps<"li">, "node" | "inline" | "className" | "children"> & {
  node: any;
  inline: boolean;
  className: boolean;
  children: any;
};

type AInput = Omit<ComponentProps<"a">, "node" | "inline" | "className" | "children"> & {
  node: any;
  inline: boolean;
  className: string;
  children: ReactNode;
};

type LocalInput2 = Omit<
  ComponentProps<typeof ImageAltTextToggle>,
  "node" | "inline" | "className" | "children"
> & {
  node: any;
  inline: boolean;
  className: boolean;
  children: ReactNode;
};

type PreInput = Omit<ComponentProps<"pre">, "node" | "children"> & {
  node: any;
  children: ReactNode;
};

type CodeInput = Omit<
  WithDefaults<ComponentProps<typeof Highlight>, "language">,
  "node" | "inline" | "className" | "children"
> & {
  node: any;
  inline: boolean;
  className: string;
  children: any;
};

export const createMarkdownComponents = ({
  showTableActions,
  showOpenInCodePen,
}: { showTableActions?: boolean; showOpenInCodePen?: boolean } = {}) => ({
  table: ({ node, inline, className, children, ...rest }: LocalInput) =>
    showTableActions ? (
      <TableViewerDialog className={className} {...rest}>
        {children}
      </TableViewerDialog>
    ) : (
      <Box overflow="auto" className="tm-table">
        <table className={className} {...rest}>
          {children}
        </table>
      </Box>
    ),
  li({ node, inline, className, children, ...rest }: LiInput) {
    const domain = children && children[0];
    const items = [];
    if (domain && typeof domain == "string") {
      if (
        domain
          .trim()
          .toLowerCase()
          .match(/^[a-z0-9]+([\-_\.]{1}[a-z0-9]+)*\.[a-z]{2,5}$/)
      ) {
        const topLevelDomain = domain.trim().toUpperCase().split(".").slice(-1)[0];
        if (topLevelDomains.includes(topLevelDomain)) {
          items.push(<AdminDomainCheck domain={domain} key="check-domain" />);
        }
      }
      if (domain.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)) {
        const backgroundColor = domain.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)![0];
        items.push(
          <ColorSwatch
            style={{
              backgroundColor,
            }}
            key="color"
          />,
        );
      }
    }
    return (
      <li
        className={(className || "") + (items.length ? " group" : "")}
        {...rest}
        // @ts-expect-error the site puts this attribute on list items
        ordered={(rest).ordered ? "true" : "false"}
      >
        {children}
        {items}
      </li>
    );
  },
  a({ node, inline, className, children, ...rest }: AInput) {
    if (rest.href && rest.href.startsWith("#tm-cite:")) {
      const [sourceIndices, setSourceIndices] = decodeURIComponent(
        rest.href.replace("#tm-cite:", ""),
      ).split("|");
      const indices = setSourceIndices ? setSourceIndices.split(",").filter(Boolean) : [];
      return (
        <CitationPill data-source-indices={sourceIndices}>
          {indices.slice(0, 3).map((item, index) => (
            <Box
              as="img"
              src={`https://www.google.com/s2/favicons?domain=${item}&sz=64`}
              alt={""}
              box="3"
              rounded="sm"
              key={index}
            />
          ))}
          {indices.length > 3 ? <Text scale="tiny">+{indices.length - 3}</Text> : null}
        </CitationPill>
      );
    }
    if (rest.href && rest.href.startsWith("#tm-file:")) {
      const [fileIndex, fileName] = decodeURIComponent(rest.href.replace("#tm-file:", "")).split(
        "|",
      );
      return (
        <DownloadPill data-file-index={fileIndex}>
          <DownloadDocumentIcon size="3" />
        </DownloadPill>
      );
    }
    if (rest.href && rest.href.startsWith(TM_ATTACHMENT_HASH_PREFIX))
      return (
        <ImageContentBlock
          inline={true}
          attachmentID={decodeURIComponent(rest.href.slice(TM_ATTACHMENT_HASH_PREFIX.length))}
        >
          {children}
        </ImageContentBlock>
      );
    const href = rest.href || "";
    return href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("#") ||
      href.startsWith("/") ? (
      <a
        className={className}
        {...rest}
        {...(rest.id
          ? {}
          : {
              target: "_blank",
              rel: "noopener",
            })}
      >
        {children}
      </a>
    ) : (
      <u className={className}>{children}</u>
    );
  },
  img: ({ node, inline, className, children, ...rest }: LocalInput2) =>
    rest.src && (rest.src as any).startsWith(TM_ATTACHMENT_HASH_PREFIX) ? (
      <ImageContentBlock
        renderVideo={true}
        attachmentID={decodeURIComponent(rest.src.slice(TM_ATTACHMENT_HASH_PREFIX.length) as any)}
        alt={rest.alt}
      />
    ) : (
      <ImageAltTextToggle className={(className || "") + " error-fallback-gray"} {...rest} />
    ),
  pre({ node, children, ...rest }: PreInput) {
    const parameters = node.children?.[0];
    if (
      parameters?.tagName === "code" &&
      parameters.properties?.className?.includes("language-mermaid")
    )
      return <MermaidDiagram code={parameters.children?.[0]?.value || ""} />;
    if (
      parameters?.tagName === "code" &&
      parameters.properties?.className?.includes("language-attachment")
    ) {
      const trimmed = parameters.children?.[0]?.value?.trim() || "";
      const attachmentPrefix = [TM_ATTACHMENT_HASH_PREFIX, TM_ATTACHMENT_URL_PREFIX].find((item) =>
        trimmed.startsWith(item),
      );
      const attachmentID = attachmentPrefix ? trimmed.slice(attachmentPrefix.length) : "";
      if (/^[A-Za-z0-9_-]+$/.test(attachmentID))
        return (
          <Stack my="4">
            <ImageContentBlock attachmentID={attachmentID} renderVideo={true} />
          </Stack>
        );
    }
    return (
      <pre dir="ltr" {...rest}>
        {children}
      </pre>
    );
  },
  code({ node, inline, className, children, ...rest }: CodeInput) {
    const match = /language-(\w+)/.exec(className || "");
    const language = match ? match[1].toLowerCase() : "";
    if (inline) return <InlineCodeText dir="ltr">{children}</InlineCodeText>;
    const highlightLanguage = languages.includes(language) ? language : "text";
    return (
      <CodeBlock code={children![0]} language={language} showOpenInCodePen={showOpenInCodePen}>
        <Highlight
          language={highlightLanguage}
          customStyle={{
            marginTop: 0,
            lineHeight: "1.25em",
            fontSize: "0.875em",
            borderRadius: 0,
          }}
          {...rest}
        >
          {String(children).replace(/\n$/, "")}
        </Highlight>
      </CodeBlock>
    );
  },
});
