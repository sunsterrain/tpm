import { RawContentPreview } from "./icons/ReactIconsSingleGlyph.jsx";
import { useLingui, Trans } from "@lingui/react";
import ReactMarkdown from "react-markdown";
import { useEffect, useMemo, useState } from "react";
import { joinClassNames } from "./ui/joinClassNames.jsx";
import "./ChatUtilities.jsx";
import { EyeIcon } from "./icons/ReactIconsMediumPack.jsx";
import { CodeSlashIcon } from "./icons/ReactIconsThreeGlyphPack.jsx";
import { CopyIcon } from "./icons/ReactIconsLargeSolidPack.jsx";
import "./Highlight.jsx";
import { MarkdownMathDetector } from "./chat/MarkdownMathDetector.jsx";
import { Stack } from "./components/ui/Stack.jsx";

import { CodeBlockButton } from "./components/buttons/CodeBlockButton.jsx";
import { PreviewGlyph } from "./components/icons/PreviewGlyph.jsx";
import { MathBlockColumn, MathBlockToolbar } from "./MathRendererElements.jsx";
let mathPluginsPromise;
function useMarkdownProps({ children, remarkPlugins, rehypePlugins }) {
  const [mathPlugins, setMathPlugins] = useState(null);
  const mathContent = useMemo(() => {
    const result = {
      containsMath: false,
      options: {
        children,
        remarkPlugins,
      },
    };
    result.options.rehypePlugins = rehypePlugins?.map((rehypePlugin) =>
      rehypePlugin !== MarkdownMathDetector
        ? rehypePlugin
        : mathPlugins || [
            MarkdownMathDetector,
            {
              onMath: () => (result.containsMath = true),
            },
          ],
    );
    return result;
  }, [children, remarkPlugins, rehypePlugins, mathPlugins]);
  useEffect(() => {
    if (!mathContent.containsMath || mathPlugins) return;
    let isActive = true;
    if (!mathPluginsPromise) {
      mathPluginsPromise = Promise.all([
        import("rehype-katex"),
        import("./MathStyles.js"),
      ])
        .then(([parameters]) => parameters.default)
        .catch((error) => {
          mathPluginsPromise = undefined;
          throw error;
        });
    }
    mathPluginsPromise.then(
      (result) => {
        if (isActive) {
          setMathPlugins(() => result);
        }
      },
      (error) => console.error("Failed to load math renderer", error),
    );
    return () => {
      isActive = false;
    };
  });
  return mathContent.options;
}

const MathRenderer = (props) => {
  const { _ } = useLingui();
  const components = useMemo(
    () => ({
      code: ({ className, ...rest }) => (
        <code
          dir="ltr"
          {...rest}
          className={joinClassNames(
            className,
            "whitespace-pre-wrap break-words",
          )}
        />
      ),
      pre: ({ node, ...rest }) => <pre dir="ltr" {...rest} />,
      ...props.components,
    }),
    [props.components],
  );
  const {
    navbarItem,
    navbarTrailingActions,
    onPinArtifact,
    onUnpinArtifacts,
    contentHeight,
    children,
    showNavbar,
    markdownClassName,
    remarkPlugins,
    rehypePlugins,
  } = props;
  const markdownProps = useMarkdownProps({
    children,
    remarkPlugins,
    rehypePlugins,
  });
  const [isCopied, setIsCopied] = useState(false);
  const [isRawShown, setIsRawShown] = useState(false);
  const renderReactMarkdownReactMarkdown = useMemo(
    () => <ReactMarkdown {...markdownProps} components={components} />,
    [markdownProps, components],
  );
  const renderRawContentPreview = useMemo(
    () => (
      <RawContentPreview
        style={{
          height: contentHeight,
        }}
        rawContent={children}
      />
    ),
    [contentHeight, children],
  );
  return showNavbar ? (
    <Stack mt="4">
      <MathBlockColumn>
        {navbarItem}
        <MathBlockToolbar>
          <CodeBlockButton
            data-element-id="code-block-preview-button"
            type="button"
            className={
              isRawShown
                ? "bg-transparent ring-transparent"
                : "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600"
            }
            onClick={() => setIsRawShown(false)}
          >
            <EyeIcon className="w-4 h-4" />
            <span>
              <Trans id="rdUucN" /* Preview */ />
            </span>
          </CodeBlockButton>
          <CodeBlockButton
            data-element-id="code-block-source-button"
            type="button"
            className={
              isRawShown
                ? "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600"
                : "bg-transparent ring-transparent"
            }
            onClick={() => setIsRawShown(true)}
          >
            <CodeSlashIcon className="w-4 h-4" />
            <span>
              <Trans id="wdxz7K" /* Source */ />
            </span>
          </CodeBlockButton>
          <CodeBlockButton
            data-element-id="code-block-copy-button"
            type="button"
            variant="editor"
            onClick={() => {
              setIsCopied(true);
              setTimeout(() => setIsCopied(false), 2e3);
              navigator.clipboard.writeText(children);
            }}
            data-tooltip-id="global"
            data-tooltip-content={_(
              isCopied
                ? {
                    id: "PiH3UR" /* Copied! */,
                  }
                : {
                    id: "NmPNJJ" /* Copy code */,
                  },
            )}
            data-tooltip-place="top"
          >
            <CopyIcon className="w-4 h-4" />
          </CodeBlockButton>
          {onPinArtifact ? (
            <CodeBlockButton
              data-element-id="code-block-pin-artifact-button"
              type="button"
              variant="editor"
              onClick={onPinArtifact}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "xgss0e" /* Show in artifacts panel */,
              })}
              data-tooltip-place="top"
            >
              <PreviewGlyph />
            </CodeBlockButton>
          ) : null}
          {onUnpinArtifacts ? (
            <CodeBlockButton
              data-element-id="code-block-unpin-artifact-button"
              type="button"
              variant="editor"
              onClick={onUnpinArtifacts}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "enkk1U" /* View inline in chat */,
              })}
              data-tooltip-place="top"
            >
              <PreviewGlyph />
            </CodeBlockButton>
          ) : null}
          {navbarTrailingActions}
        </MathBlockToolbar>
      </MathBlockColumn>
      <div>
        {isRawShown ? (
          renderRawContentPreview
        ) : (
          <div className={markdownClassName}>
            {renderReactMarkdownReactMarkdown}
          </div>
        )}
      </div>
    </Stack>
  ) : (
    renderReactMarkdownReactMarkdown
  );
};
export { MathRenderer };
