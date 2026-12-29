// Draws Markdown the way the app does, for tests/markdown.test.mjs. Bundled by load-source.mjs.
import { renderToStaticMarkup } from "react-dom/server";
import RemarkBreaks from "remark-breaks";
import RemarkGfm from "remark-gfm";
import { createMarkdownComponents } from "../../source/features/chat/conversation/markdown/createMarkdownComponents.tsx";
import {
  REHYPE_PLUGINS,
  REMARK_PLUGINS,
} from "../../source/features/chat/conversation/MessageRendering.ts";
import { ShareChatHtmlApi } from "../../source/features/chat/sharing/ShareChatHtml.tsx";
import { MathRenderer } from "../../source/shared/ui/MathRenderer.tsx";
import { FormulaPlugin } from "../../source/shared/utils/FormulaPlugin.ts";
import { MarkdownMathDetector } from "../../source/shared/utils/MarkdownMathDetector.ts";

const chatComponents = createMarkdownComponents({
  showTableActions: true,
  showOpenInCodePen: true,
});
const plainComponents = createMarkdownComponents();
const rehypePluginsWithFormulas: any[] = REHYPE_PLUGINS.map((plugin) =>
  plugin === MarkdownMathDetector ? FormulaPlugin : plugin,
);

function draw(text: string, options: any) {
  return renderToStaticMarkup(<MathRenderer {...options}>{text}</MathRenderer>);
}

/** A message in the chat before the formula code has loaded. */
export const drawBeforeFormulas = (text: string) =>
  draw(text, {
    remarkPlugins: REMARK_PLUGINS,
    rehypePlugins: REHYPE_PLUGINS,
    components: chatComponents,
  });

/** A message in the chat. */
export const drawMessage = (text: string) =>
  draw(text, {
    remarkPlugins: REMARK_PLUGINS,
    rehypePlugins: rehypePluginsWithFormulas,
    components: chatComponents,
  });

/** Text elsewhere: the login page, an introduction, an attachment. */
export const drawPlain = (text: string) =>
  draw(text, {
    remarkPlugins: REMARK_PLUGINS,
    rehypePlugins: rehypePluginsWithFormulas,
    components: plainComponents,
  });

/** A plugin's description. */
export const drawPlugin = (text: string) =>
  draw(text, { remarkPlugins: [RemarkGfm, RemarkBreaks], components: {} });

/** The page with the chat as HTML. */
export const drawShared = (text: string) =>
  renderToStaticMarkup(
    <ShareChatHtmlApi.default
      chatData={{ chatID: "1", messages: [{ role: "assistant", content: text }] }}
    />,
  );
