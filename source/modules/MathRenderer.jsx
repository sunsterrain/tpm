import { ReactIconsSingleGlyph } from "./icons/ReactIconsSingleGlyph.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import ReactMarkdownReactMarkdown from "react-markdown";
import * as React from "react";
import { joinClassNames } from "./ChatUtilities.jsx";
import { EyeIcon } from "./icons/ReactIconsMediumPack.jsx";
import { CodeSlashIcon } from "./icons/ReactIconsThreeGlyphPack.jsx";
import { CopyIcon } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"],
};
import { RawContentPreview } from "./icons/ReactIconsSingleGlyph.jsx";
import { MarkdownMathDetector } from "./chat/MarkdownMathDetector.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Button } from "./components/ui/Button.jsx";
let value;
HighlightImport;
const MathRenderer = (props) => {
  let { _: _ } = useLingui(),
    components = React.useMemo(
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
    ),
    {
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
    } = props,
    value2 = (function ({
      children: children2,
      remarkPlugins: remarkPlugins2,
      rehypePlugins: rehypePlugins2,
    }) {
      let [state, setState] = React.useState(null),
        value3 = React.useMemo(() => {
          let result = {
            containsMath: false,
            options: {
              children: children2,
              remarkPlugins: remarkPlugins2,
            },
          };
          result.options.rehypePlugins = rehypePlugins2?.map((item) =>
            item !== MarkdownMathDetector
              ? item
              : state || [
                  MarkdownMathDetector,
                  {
                    onMath: () => (result.containsMath = true),
                  },
                ],
          );
          return result;
        }, [children2, remarkPlugins2, rehypePlugins2, state]);
      React.useEffect(() => {
        if (!value3.containsMath || state) return;
        let flag = true;
        (!value &&
          (value = Promise.all([
            import("rehype-katex"),
            import("./MathStyles.js"),
          ])
            .then(([value4]) => value4.default)
            .catch((error) => {
              value = undefined;
              throw error;
            })),
        value).then(
          (result) => {
            flag && setState(() => result);
          },
          (value4) => console.error("Failed to load math renderer", value4),
        );
        return () => {
          flag = false;
        };
      });
      return value3.options;
    })({
      children,
      remarkPlugins,
      rehypePlugins,
    }),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    value5 = React.useMemo(
      () => <ReactMarkdownReactMarkdown {...value2} components={components} />,
      [value2, components],
    ),
    value6 = React.useMemo(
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
      <Stack
        layout="column"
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
              flag3
                ? "bg-transparent ring-transparent"
                : "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
            )}
            onClick={() => setFlag3(false)}
          >
            <EyeIcon className="w-4 h-4" />
            <span>
              <Trans id="rdUucN" />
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
              flag3
                ? "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600"
                : "bg-transparent ring-transparent",
            )}
            onClick={() => setFlag3(true)}
          >
            <CodeSlashIcon className="w-4 h-4" />
            <span>
              <Trans id="wdxz7K" />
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
              setFlag2(true);
              setTimeout(() => setFlag2(false), 2e3);
              navigator.clipboard.writeText(children);
            }}
            data-tooltip-id="global"
            data-tooltip-content={_(
              flag2
                ? {
                    id: "PiH3UR",
                  }
                : {
                    id: "NmPNJJ",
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
                id: "xgss0e",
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
                id: "enkk1U",
              })}
              data-tooltip-place="top"
            >
              <ReactIconsSingleGlyph className="w-4 h-4 scale-125" />
            </Button>
          ) : null}
          {navbarTrailingActions}
        </div>
      </Stack>
      <div>
        {flag3 ? value6 : <div className={markdownClassName}>{value5}</div>}
      </div>
    </Stack>
  ) : (
    value5
  );
};
export { MathRenderer };
