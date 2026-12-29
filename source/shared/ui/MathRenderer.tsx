import { tooltip } from "./tooltip.ts";
import { RawContentPreview } from "./RawContentPreview.tsx";
import { useLingui, Trans } from "@lingui/react";
import ReactMarkdown from "react-markdown";
import { useEffect, useMemo, useState } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";
import { EyeFlatIcon, CopySolidIcon } from "../icons/libraryIcons.ts";
import { CodeSlashIcon } from "../icons/CodeSlashIcon.tsx";
import { MarkdownMathDetector } from "../utils/MarkdownMathDetector.ts";
import { Stack } from "./Stack.tsx";
import { CodeBlockButton } from "./buttons/CodeBlockButton.tsx";
import { PreviewGlyph } from "./icons/PreviewGlyph.tsx";
import { Column } from "./Column.tsx";
import type { StackProps } from "./Stack.tsx";
import type { ComponentProps, MouseEvent, ReactNode } from "react";

function MathBlockColumn(props: StackProps) {
  return (
    <Column align="end" justify="end" gap="2" textAlign="center" mb="2" responsiveRow {...props} />
  );
}

function MathBlockToolbar(props: StackProps) {
  return (
    <Stack
      layout="inline"
      gap="1"
      padding="0.5"
      rounded="md"
      shadow="sm"
      ms="auto"
      isolate
      className="bg-gray-200 dark:bg-gray-800"
      {...props}
    />
  );
}

let mathPluginsPromise: any;
interface UseMarkdownPropsOptions {
  children: ReactNode;
  remarkPlugins?: any[];
  rehypePlugins: ((value?: { onMath?: () => void }) => (node: any) => void)[] | undefined;
}

function useMarkdownProps({ children, remarkPlugins, rehypePlugins }: UseMarkdownPropsOptions) {
  const [mathPlugins, setMathPlugins] = useState<boolean | null | undefined>(null);
  const mathContent = useMemo(() => {
    const result: Record<string, any> = {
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
      mathPluginsPromise = Promise.all([import("rehype-katex"), import("./MathStyles.ts")])
        .then(([parameters]) => parameters.default)
        .catch((error) => {
          mathPluginsPromise = undefined;
          throw error;
        });
    }
    mathPluginsPromise.then(
      (result: any) => {
        if (isActive) {
          setMathPlugins(() => result);
        }
      },
      (error: any) => console.error("Failed to load math renderer", error),
    );
    return () => {
      isActive = false;
    };
  });
  return mathContent.options;
}

interface MathRendererProps {
  children?: ReactNode;
  components: any;
  remarkPlugins?: any[];
  rehypePlugins?: ((value?: { onMath?: () => void }) => (node: any) => void)[];
  contentHeight?: string;
  showNavbar?: boolean;
  navbarItem?: ReactNode;
  navbarTrailingActions?: ReactNode;
  onUnpinArtifacts?: (event: MouseEvent<HTMLButtonElement>) => void;
  key?: any;
}

export const MathRenderer = (props: MathRendererProps) => {
  const { _ } = useLingui();
  const components = useMemo(
    () => ({
      code: ({
        className,
        ...rest
      }: Omit<ComponentProps<"code">, "className"> & { className: string }) => (
        <code
          dir="ltr"
          {...rest}
          className={joinClassNames(className, "whitespace-pre-wrap break-words")}
        />
      ),
      pre: ({ node, ...rest }: Omit<ComponentProps<"pre">, "node"> & { node: any }) => (
        <pre dir="ltr" {...rest} />
      ),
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
  }: any = props;
  const markdownProps = useMarkdownProps({
    children,
    remarkPlugins,
    rehypePlugins,
  });
  const [isCopied, setIsCopied] = useState(false);
  const [isRawShown, setIsRawShown] = useState(false);
  const renderedMarkdown = useMemo(
    () => <ReactMarkdown {...markdownProps} components={components} />,
    [markdownProps, components],
  );
  const rawContentPreview = useMemo(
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
            icon={<EyeFlatIcon className="w-4 h-4" />}
            data-element-id="code-block-preview-button"
            type="button"
            fill={isRawShown ? "transparent" : undefined}
            ringLine={isRawShown ? "transparent" : undefined}
            variant={isRawShown ? undefined : "editor"}
            onClick={() => setIsRawShown(false)}
          >
            <Trans id="rdUucN" /* Preview */ />
          </CodeBlockButton>
          <CodeBlockButton
            icon={<CodeSlashIcon className="w-4 h-4" />}
            data-element-id="code-block-source-button"
            type="button"
            variant={isRawShown ? "editor" : undefined}
            fill={isRawShown ? undefined : "transparent"}
            ringLine={isRawShown ? undefined : "transparent"}
            onClick={() => setIsRawShown(true)}
          >
            <Trans id="wdxz7K" /* Source */ />
          </CodeBlockButton>
          <CodeBlockButton
            data-element-id="code-block-copy-button"
            type="button"
            variant="editor"
            onClick={() => {
              setIsCopied(true);
              setTimeout(() => setIsCopied(false), 2000);
              navigator.clipboard.writeText(children);
            }}
            {...tooltip(
              _(
                isCopied
                  ? {
                      id: "PiH3UR" /* Copied! */,
                    }
                  : {
                      id: "NmPNJJ" /* Copy code */,
                    },
              ),
              { place: "top" },
            )}
          >
            <CopySolidIcon className="w-4 h-4" />
          </CodeBlockButton>
          {onPinArtifact ? (
            <CodeBlockButton
              data-element-id="code-block-pin-artifact-button"
              type="button"
              variant="editor"
              onClick={onPinArtifact}
              {...tooltip(
                _({
                  id: "xgss0e" /* Show in artifacts panel */,
                }),
                { place: "top" },
              )}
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
              {...tooltip(
                _({
                  id: "enkk1U" /* View inline in chat */,
                }),
                { place: "top" },
              )}
            >
              <PreviewGlyph />
            </CodeBlockButton>
          ) : null}
          {navbarTrailingActions}
        </MathBlockToolbar>
      </MathBlockColumn>
      <div>
        {isRawShown ? (
          rawContentPreview
        ) : (
          <div className={markdownClassName}>{renderedMarkdown}</div>
        )}
      </div>
    </Stack>
  ) : (
    renderedMarkdown
  );
};
