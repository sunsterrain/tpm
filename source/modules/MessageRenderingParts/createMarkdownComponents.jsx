import { DownloadDocumentIcon } from "../icons/DownloadDocumentIcon.jsx";
import { topLevelDomains } from "../MessageRendering.jsx";
import { CodeBlock, MermaidDiagram } from "../CodeBlock.jsx";
import { ImageAltTextToggle } from "../chat/ImageAltTextToggle.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
import {
  TM_ATTACHMENT_HASH_PREFIX,
  TM_ATTACHMENT_URL_PREFIX,
} from "../state/ApplicationConstants.jsx";
import { AdminDomainCheck } from "../account/AdminDomainCheck.jsx";
import { TableViewerDialog } from "../chat/TableViewerDialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { languages, Highlight as SharedHighlight } from "../Highlight.jsx";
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
          <div
            className="m-0 ms-1 w-4 h-4 rounded-md inline-block border border-gray-200 align-middle"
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
        <span
          className="inline-flex items-center gap-0.5 px-1 py-0.5 mx-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium align-middle cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/50 h-6"
          data-source-indices={sourceIndices}
        >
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
        </span>
      );
    }
    if (rest.href && rest.href.startsWith("#tm-file:")) {
      const [fileIndex, fileName] = decodeURIComponent(
        rest.href.replace("#tm-file:", ""),
      ).split("|");
      return (
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium align-middle h-6 ms-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
          data-file-index={fileIndex}
        >
          <DownloadDocumentIcon className="w-3 h-3" />
        </span>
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
    if (inline)
      return (
        <code
          dir="ltr"
          className="inline border border-gray-200 rounded bg-gray-100 dark:bg-gray-900 dark:border-gray-700 px-1"
        >
          {children}
        </code>
      );
    const language2 = languages.includes(language) ? language : "text";
    return (
      <CodeBlock
        code={children[0]}
        language={language}
        showOpenInCodePen={showOpenInCodePen}
      >
        <SharedHighlight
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
        </SharedHighlight>
      </CodeBlock>
    );
  },
});
