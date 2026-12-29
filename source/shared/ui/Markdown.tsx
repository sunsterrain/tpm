import ReactMarkdown, { type Options } from "react-markdown";

/** Draws a line above the footnotes, in place of a heading that is always in English. */
function FootnoteLinePlugin() {
  return (tree: any) => {
    const section = tree.children.find((node: any) => node.properties?.dataFootnotes);
    const heading = section?.children.find((node: any) => node.properties?.id === "footnote-label");
    if (!heading) return;
    heading.tagName = "hr";
    heading.properties = { id: "footnote-label" };
    heading.children = [];
  };
}

/**
 * Keeps every address as written. Pictures inside a message and links to other apps would be dropped otherwise.
 * React itself blocks `javascript:` links, and the chat decides which links can be opened.
 */
const keepUrl = (url: string) => url;

/** Markdown with the app's rules for addresses and footnotes. Draws nothing for content that is not text. */
export function Markdown({ children, rehypePlugins, ...options }: Options) {
  return (
    <ReactMarkdown
      {...options}
      rehypePlugins={[FootnoteLinePlugin, ...(rehypePlugins || [])]}
      urlTransform={keepUrl}
    >
      {typeof children === "string" ? children : ""}
    </ReactMarkdown>
  );
}
