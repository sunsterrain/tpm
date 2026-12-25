import { DownloadDocumentIcon } from "../../../../shared/icons/DownloadDocumentIcon.jsx";
import { topLevelDomains } from "./topLevelDomains.js";
import { CodeBlock, MermaidDiagram } from "../../../../shared/ui/CodeBlock.jsx";
import { ImageAltTextToggle } from "../ImageAltTextToggle.jsx";
import { ImageContentBlock } from "../ImageContentBlock.jsx";
import {
  TM_ATTACHMENT_HASH_PREFIX,
  TM_ATTACHMENT_URL_PREFIX,
} from "../../../../shared/constants/ApplicationConstants.js";
import { AdminDomainCheck } from "../../../account/AdminDomainCheck.jsx";
import { TableViewerDialog } from "../TableViewerDialog.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { languages, Highlight } from "../../../../shared/ui/Highlight.jsx";
import {
  CitationPill,
  ColorSwatch,
  DownloadPill,
  InlineCodeText,
} from "./createMarkdownComponentsElements.jsx";

export const createMarkdownComponents = ({
  showTableActions,
  showOpenInCodePen,
} = {}) => ({
  table: ({ node, inline, className, children, ...rest }) =>
    showTableActions ? (
      <TableViewerDialog className={className} {...rest}>
        {children}
      </TableViewerDialog>
    ) : (
      <div className="overflow-auto tm-table">
        <table className={className} {...rest}>
          {children}
        </table>
      </div>
    ),
  li({ node, inline, className, children, ...rest }) {
    const domain = children && children[0];
    const items = [];
    if (domain && typeof domain == "string") {
      if (
        domain
          .trim()
          .toLowerCase()
          .match(/^[a-z0-9]+([\-_\.]{1}[a-z0-9]+)*\.[a-z]{2,5}$/)
      ) {
        const topLevelDomain = domain
          .trim()
          .toUpperCase()
          .split(".")
          .slice(-1)[0];
        if (topLevelDomains.includes(topLevelDomain)) {
          items.push(<AdminDomainCheck domain={domain} key="check-domain" />);
        }
      }
      if (domain.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)) {
        const backgroundColor = domain
          .trim()
          .match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)[0];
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
        ordered={rest.ordered ? "true" : "false"}
      >
        {children}
        {items}
      </li>
    );
  },
  a({ node, inline, className, children, ...rest }) {
    if (rest.href && rest.href.startsWith("#tm-cite:")) {
      const [sourceIndices, setSourceIndices] = decodeURIComponent(
        rest.href.replace("#tm-cite:", ""),
      ).split("|");
      const items = setSourceIndices
        ? setSourceIndices.split(",").filter(Boolean)
        : [];
      return (
        <CitationPill data-source-indices={sourceIndices}>
          {items.slice(0, 3).map((item, index) => (
            <img
              src={`https://www.google.com/s2/favicons?domain=${item}&sz=64`}
              alt={""}
              className="w-3 h-3 rounded-sm"
              key={index}
            />
          ))}
          {items.length > 3 ? (
            <span className="text-[10px]">+{items.length - 3}</span>
          ) : null}
        </CitationPill>
      );
    }
    if (rest.href && rest.href.startsWith("#tm-file:")) {
      const [fileIndex, fileName] = decodeURIComponent(
        rest.href.replace("#tm-file:", ""),
      ).split("|");
      return (
        <DownloadPill data-file-index={fileIndex}>
          <DownloadDocumentIcon className="w-3 h-3" />
        </DownloadPill>
      );
    }
    if (rest.href && rest.href.startsWith(TM_ATTACHMENT_HASH_PREFIX))
      return (
        <ImageContentBlock
          inline={true}
          attachmentID={decodeURIComponent(
            rest.href.slice(TM_ATTACHMENT_HASH_PREFIX.length),
          )}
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
  img: ({ node, inline, className, children, ...rest }) =>
    rest.src && rest.src.startsWith(TM_ATTACHMENT_HASH_PREFIX) ? (
      <ImageContentBlock
        renderVideo={true}
        attachmentID={decodeURIComponent(
          rest.src.slice(TM_ATTACHMENT_HASH_PREFIX.length),
        )}
        alt={rest.alt}
      />
    ) : (
      <ImageAltTextToggle
        className={(className || "") + " error-fallback-gray"}
        {...rest}
      />
    ),
  pre({ node, children, ...rest }) {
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
      const found = [TM_ATTACHMENT_HASH_PREFIX, TM_ATTACHMENT_URL_PREFIX].find(
        (item) => trimmed.startsWith(item),
      );
      const attachmentID = found ? trimmed.slice(found.length) : "";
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
  code({ node, inline, className, children, ...rest }) {
    const match = /language-(\w+)/.exec(className || "");
    const language = match ? match[1].toLowerCase() : "";
    if (inline) return <InlineCodeText dir="ltr">{children}</InlineCodeText>;
    const language2 = languages.includes(language) ? language : "text";
    return (
      <CodeBlock
        code={children[0]}
        language={language}
        showOpenInCodePen={showOpenInCodePen}
      >
        <Highlight
          language={language2}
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
