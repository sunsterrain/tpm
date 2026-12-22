import { DownloadDocumentIcon } from "../icons/DownloadDocumentIcon.jsx";
import { topLevelDomains } from "../MessageRendering.jsx";
import { MermaidView, MermaidDiagram } from "../MermaidView.jsx";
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
export const MessageRenderingView = ({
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
    let domain = children && children[0],
      items = [];
    if (domain && typeof domain == "string") {
      if (
        domain
          .trim()
          .toLowerCase()
          .match(/^[a-z0-9]+([\-_\.]{1}[a-z0-9]+)*\.[a-z]{2,5}$/)
      ) {
        let value = domain.trim().toUpperCase().split(".").slice(-1)[0];
        topLevelDomains.includes(value) &&
          items.push(<AdminDomainCheck domain={domain} key="check-domain" />);
      }
      if (domain.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)) {
        let value = domain.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)[0];
        items.push(
          <div
            className="m-0 ms-1 w-4 h-4 rounded-md inline-block border border-gray-200 align-middle"
            style={{
              backgroundColor: value,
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
      let [value, text] = decodeURIComponent(
          rest.href.replace("#tm-cite:", ""),
        ).split("|"),
        items = text ? text.split(",").filter(Boolean) : [];
      return (
        <span
          className="inline-flex items-center gap-0.5 px-1 py-0.5 mx-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium align-middle cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/50 h-6"
          data-source-indices={value}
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
      let [value, value2] = decodeURIComponent(
        rest.href.replace("#tm-file:", ""),
      ).split("|");
      return (
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium align-middle h-6 ms-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
          data-file-index={value}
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
    let href = rest.href || "";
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
    let value = node.children?.[0];
    if (
      value?.tagName === "code" &&
      value.properties?.className?.includes("language-mermaid")
    )
      return <MermaidDiagram code={value.children?.[0]?.value || ""} />;
    if (
      value?.tagName === "code" &&
      value.properties?.className?.includes("language-attachment")
    ) {
      let trimmed = value.children?.[0]?.value?.trim() || "",
        found = [TM_ATTACHMENT_HASH_PREFIX, TM_ATTACHMENT_URL_PREFIX].find(
          (item) => trimmed.startsWith(item),
        ),
        attachmentID = found ? trimmed.slice(found.length) : "";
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
    let match = /language-(\w+)/.exec(className || ""),
      language = match ? match[1].toLowerCase() : "";
    if (inline)
      return (
        <code
          dir="ltr"
          className="inline border border-gray-200 rounded bg-gray-100 dark:bg-gray-900 dark:border-gray-700 px-1"
        >
          {children}
        </code>
      );
    let language2 = languages.includes(language) ? language : "text";
    return (
      <MermaidView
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
      </MermaidView>
    );
  },
});
