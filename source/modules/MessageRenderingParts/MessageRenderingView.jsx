import { DownloadDocumentIcon } from "../icons/DownloadDocumentIcon.jsx";
import { topLevelDomains, Highlight } from "../MessageRendering.jsx";
import { MermaidView } from "../MermaidView.jsx";
import { MermaidDiagram } from "../MermaidView.jsx";
import { ImageAltTextToggle } from "../chat/ImageAltTextToggle.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
import {
  TM_ATTACHMENT_HASH_PREFIX,
  TM_ATTACHMENT_URL_PREFIX,
} from "../state/ApplicationConstants.jsx";
import { AdminDomainCheck } from "../account/AdminDomainCheck.jsx";
import { TableViewerDialog } from "../chat/TableViewerDialog.jsx";
export const MessageRenderingView = ({
  showTableActions,
  showOpenInCodePen,
} = {}) => ({
  table: ({ node, inline, className, children, ...i }) =>
    showTableActions ? (
      <TableViewerDialog className={className} {...i}>
        {children}
      </TableViewerDialog>
    ) : (
      <div className="overflow-auto tm-table">
        <table className={className} {...i}>
          {children}
        </table>
      </div>
    ),
  li({ node, inline, className, children, ...i }) {
    let c = children && children[0],
      l = [];
    if (c && "string" == typeof c) {
      if (
        c
          .trim()
          .toLowerCase()
          .match(/^[a-z0-9]+([\-_\.]{1}[a-z0-9]+)*\.[a-z]{2,5}$/)
      ) {
        let e = c.trim().toUpperCase().split(".").slice(-1)[0];
        topLevelDomains.includes(e) &&
          l.push(<AdminDomainCheck domain={c} key="check-domain" />);
      }
      if (c.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)) {
        let e = c.trim().match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/)[0];
        l.push(
          <div
            className="m-0 ms-1 w-4 h-4 rounded-md inline-block border border-gray-200 align-middle"
            style={{
              backgroundColor: e,
            }}
            key="color"
          />,
        );
      }
    }
    return (
      <li
        className={(className || "") + (l.length ? " group" : "")}
        {...i}
        ordered={i.ordered ? "true" : "false"}
      >
        {children}
        {l}
      </li>
    );
  },
  a({ node, inline, className, children, ...i }) {
    if (i.href && i.href.startsWith("#tm-cite:")) {
      let [e, n] = decodeURIComponent(i.href.replace("#tm-cite:", "")).split(
          "|",
        ),
        r = n ? n.split(",").filter(Boolean) : [];
      return (
        <span
          className="inline-flex items-center gap-0.5 px-1 py-0.5 mx-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium align-middle cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/50 h-6"
          data-source-indices={e}
        >
          {r.slice(0, 3).map((e, n) => (
            <img
              src={`https://www.google.com/s2/favicons?domain=${e}&sz=64`}
              alt={""}
              className="w-3 h-3 rounded-sm"
              key={n}
            />
          ))}
          {r.length > 3 ? (
            <span className="text-[10px]">+{r.length - 3}</span>
          ) : null}
        </span>
      );
    }
    if (i.href && i.href.startsWith("#tm-file:")) {
      let [e, n] = decodeURIComponent(i.href.replace("#tm-file:", "")).split(
        "|",
      );
      return (
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium align-middle h-6 ms-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
          data-file-index={e}
        >
          <DownloadDocumentIcon className="w-3 h-3" />
        </span>
      );
    }
    if (i.href && i.href.startsWith(TM_ATTACHMENT_HASH_PREFIX))
      return (
        <ImageContentBlock
          inline={true}
          attachmentID={decodeURIComponent(
            i.href.slice(TM_ATTACHMENT_HASH_PREFIX.length),
          )}
        >
          {children}
        </ImageContentBlock>
      );
    let c = i.href || "";
    return c.startsWith("http://") ||
      c.startsWith("https://") ||
      c.startsWith("#") ||
      c.startsWith("/") ? (
      <a
        className={className}
        {...i}
        {...(i.id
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
  img: ({ node, inline, className, children, ...c }) =>
    c.src && c.src.startsWith(TM_ATTACHMENT_HASH_PREFIX) ? (
      <ImageContentBlock
        renderVideo={true}
        attachmentID={decodeURIComponent(
          c.src.slice(TM_ATTACHMENT_HASH_PREFIX.length),
        )}
        alt={c.alt}
      />
    ) : (
      <ImageAltTextToggle
        className={(className || "") + " error-fallback-gray"}
        {...c}
      />
    ),
  pre({ node, children, ...a }) {
    let o = node.children?.[0];
    if (
      o?.tagName === "code" &&
      o.properties?.className?.includes("language-mermaid")
    )
      return <MermaidDiagram code={o.children?.[0]?.value || ""} />;
    if (
      o?.tagName === "code" &&
      o.properties?.className?.includes("language-attachment")
    ) {
      let e = o.children?.[0]?.value?.trim() || "",
        r = [TM_ATTACHMENT_HASH_PREFIX, TM_ATTACHMENT_URL_PREFIX].find((t) =>
          e.startsWith(t),
        ),
        a = r ? e.slice(r.length) : "";
      if (/^[A-Za-z0-9_-]+$/.test(a))
        return (
          <div className="my-4">
            <ImageContentBlock attachmentID={a} renderVideo={true} />
          </div>
        );
    }
    return (
      <pre dir="ltr" {...a}>
        {children}
      </pre>
    );
  },
  code({ node, inline, className, children, ...i }) {
    let l = /language-(\w+)/.exec(className || ""),
      u = l ? l[1].toLowerCase() : "";
    if (inline)
      return (
        <code
          dir="ltr"
          className="inline border border-gray-200 rounded bg-gray-100 dark:bg-gray-900 dark:border-gray-700 px-1"
        >
          {children}
        </code>
      );
    let d = Highlight.g.includes(u) ? u : "text";
    return (
      <MermaidView
        code={children[0]}
        language={u}
        showOpenInCodePen={showOpenInCodePen}
      >
        <Highlight.U
          language={d}
          customStyle={{
            marginTop: 0,
            lineHeight: "1.25em",
            fontSize: "0.875em",
            borderRadius: 0,
          }}
          {...i}
        >
          {String(children).replace(/\n$/, "")}
        </Highlight.U>
      </MermaidView>
    );
  },
});
