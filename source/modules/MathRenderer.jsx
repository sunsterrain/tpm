import {
  ReactIconsSingleGlyph,
  RawContentPreview,
} from "./icons/ReactIconsSingleGlyph.jsx";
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
import { Column } from "./components/ui/Column.jsx";
import { Button } from "./components/ui/Button.jsx";
let mathPluginsPromise;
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
  const markdownProps = (function ({ children, remarkPlugins, rehypePlugins }) {
    const [state, setState] = useState(null);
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
          : state || [
              MarkdownMathDetector,
              {
                onMath: () => (result.containsMath = true),
              },
            ],
      );
      return result;
    }, [children, remarkPlugins, rehypePlugins, state]);
    useEffect(() => {
      if (!mathContent.containsMath || state) return;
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
            setState(() => result);
          }
        },
        (error) => console.error("Failed to load math renderer", error),
      );
      return () => {
        isActive = false;
      };
    });
    return mathContent.options;
  })({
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
      <Column
        align="end"
        justify="end"
        gap="2"
        textAlign="center"
        mb="2"
        responsiveRow
      >
        {navbarItem}
        <div className="ms-auto isolate inline-flex rounded-md shadow-sm p-0.5 bg-gray-200 dark:bg-gray-800 gap-1">
          <Button
            data-element-id="code-block-preview-button"
            type="button"
            rounded="md"
            layout="inlineRow"
            gap="1.5"
            scale="xs"
            padding="slim"
            position="relative"
            className={joinClassNames(
              "ring-1 ring-inset focus:z-10",
              isRawShown
                ? "bg-transparent ring-transparent"
                : "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
            )}
            onClick={() => setIsRawShown(false)}
          >
            <EyeIcon className="w-4 h-4" />
            <span>
              <Trans id="rdUucN" /* Preview */ />
            </span>
          </Button>
          <Button
            data-element-id="code-block-source-button"
            type="button"
            rounded="md"
            layout="inlineRow"
            gap="1.5"
            scale="xs"
            padding="slim"
            position="relative"
            className={joinClassNames(
              "ring-1 ring-inset focus:z-10",
              isRawShown
                ? "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600"
                : "bg-transparent ring-transparent",
            )}
            onClick={() => setIsRawShown(true)}
          >
            <CodeSlashIcon className="w-4 h-4" />
            <span>
              <Trans id="wdxz7K" /* Source */ />
            </span>
          </Button>
          <Button
            data-element-id="code-block-copy-button"
            type="button"
            rounded="md"
            layout="inlineRow"
            gap="1.5"
            scale="xs"
            padding="slim"
            position="relative"
            className={joinClassNames(
              "ring-1 ring-inset focus:z-10 bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
            )}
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
          </Button>
          {onPinArtifact ? (
            <Button
              data-element-id="code-block-pin-artifact-button"
              type="button"
              rounded="md"
              layout="inlineRow"
              gap="1.5"
              scale="xs"
              padding="slim"
              position="relative"
              className={joinClassNames(
                "ring-1 ring-inset focus:z-10 bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
              )}
              onClick={onPinArtifact}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "xgss0e" /* Show in artifacts panel */,
              })}
              data-tooltip-place="top"
            >
              <ReactIconsSingleGlyph className="w-4 h-4 scale-125" />
            </Button>
          ) : null}
          {onUnpinArtifacts ? (
            <Button
              data-element-id="code-block-unpin-artifact-button"
              type="button"
              rounded="md"
              layout="inlineRow"
              gap="1.5"
              scale="xs"
              padding="slim"
              position="relative"
              className={joinClassNames(
                "ring-1 ring-inset focus:z-10 bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
              )}
              onClick={onUnpinArtifacts}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "enkk1U" /* View inline in chat */,
              })}
              data-tooltip-place="top"
            >
              <ReactIconsSingleGlyph className="w-4 h-4 scale-125" />
            </Button>
          ) : null}
          {navbarTrailingActions}
        </div>
      </Column>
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
