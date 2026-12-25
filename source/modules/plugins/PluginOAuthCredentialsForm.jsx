import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { PieChartIcon } from "../icons/PieChartIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { MathRenderer } from "../MathRenderer.jsx";
import "../chat/ChatRuntimeContext.jsx";
import "../icons/OpenPackageIcon.jsx";
import { StackedCopyIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import "../icons/ShieldIcon.jsx";
import { TableIcon } from "../icons/VideoAndSpreadsheetIcons.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
const inputClassName =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";
function PluginOAuthCredentialsForm({
  getCallbackURL,
  oauthCredentials,
  disabled,
  onUpdated,
  sharedOAuthConnection,
}) {
  const { _ } = useLingui();
  const clientID = oauthCredentials?.clientID || "";
  const clientSecret = oauthCredentials?.clientSecret || "";
  const [clientID2, setClientID2] = useState(clientID);
  const [clientSecret2, setClientSecret2] = useState(clientSecret);
  const isMissing =
    !sharedOAuthConnection &&
    (clientID2 !== clientID || clientSecret2 !== clientSecret);
  return (
    <Column gap="4">
      {sharedOAuthConnection ? (
        <Paragraph
          tone="heading"
          fill="mist"
          scale="sm"
          rounded="xl"
          padding="4"
        >
          <Trans
            id="Uq12gN" /* This plugin is using a shared OAuth connection. You can edit the connection settings in th... */
          />
        </Paragraph>
      ) : null}
      <Stack space="2">
        {getCallbackURL ? (
          <Column gap="2">
            <FieldTitle
              label={
                <Trans id="cPsPnt" /* OAuth Callback URL for this plugin */ />
              }
            >
              <Trans
                id="0WKTdg" /* This URL is only valid for the current plugin. */
              />
            </FieldTitle>
            <input
              data-element-id="plugins-oauth-credentials-redirect-url-input"
              className={inputClassName}
              type="text"
              value={getCallbackURL()}
              readOnly={true}
            />
          </Column>
        ) : null}
        <Column gap="2">
          <FieldTitle label={<Trans id="FHJMtd" /* OAuth Client ID */ />}>
            <Trans
              id="adLo0Q" /* Get the client ID from your OAuth provider. */
            />
          </FieldTitle>
          <input
            data-element-id="plugins-oauth-credentials-client-id-input"
            className={inputClassName}
            type="text"
            autoCorrect="off"
            autoComplete="off"
            placeholder={_({
              id: "FHJMtd" /* OAuth Client ID */,
            })}
            disabled={disabled}
            value={clientID2}
            onChange={(event) => setClientID2(event.target.value)}
          />
        </Column>
        <Column gap="2">
          <FieldTitle label={<Trans id="EAEmSC" /* OAuth Client Secret */ />}>
            <Trans
              id="oKCuHn" /* Get the client secret from your OAuth provider. */
            />
          </FieldTitle>
          <SecretInput
            data-element-id="plugins-oauth-credentials-client-secret-input"
            className={inputClassName}
            placeholder={_({
              id: "uDlpb7" /* OAuth Client secret */,
            })}
            disabled={disabled}
            value={clientSecret2}
            onChange={setClientSecret2}
          />
        </Column>
      </Stack>
      <Row gap="2">
        <ThemedButton
          data-element-id="plugins-oauth-credentials-save-button"
          onClick={() => {
            onUpdated({
              clientID: clientID2,
              clientSecret: clientSecret2,
            });
          }}
          theme="blue"
          fitWidth
          disabled={disabled || !isMissing}
        >
          <Trans id="YqNpok" /* Save credentials */ />
        </ThemedButton>
        {isMissing ? (
          <ThemedButton
            data-element-id="plugins-oauth-credentials-discard-button"
            onClick={() => {
              setClientID2(clientID);
              setClientSecret2(clientSecret);
            }}
            theme="transparent"
            disabled={disabled}
          >
            <Trans id="3EbjfR" /* Discard changes */ />
          </ThemedButton>
        ) : null}
      </Row>
    </Column>
  );
}
const options = {
  Word: "word",
  Excel: "excel",
  PowerPoint: "powerpoint",
  PDF: "pdf",
  CSV: "csv",
  JSON: "json",
  XML: "xml",
  "PNG, JPG & GIF": "image",
  Python: "python",
  JavaScript: "javascript",
  SQLite: "sqlite",
  FFmpeg: "ffmpeg",
  pandas: "pandas",
  NumPy: "numpy",
  Matplotlib: "matplotlib",
  Plotly: "plotly",
  Bokeh: "bokeh",
  Jinja2: "jinja",
};
function NameView({ name }) {
  const option = options[name];
  return (
    <Text
      layout="row"
      box="6"
      noShrink
      rounded="full"
      fill="white"
      justify="center"
      className="ring-1 ring-slate-200/70"
      data-tooltip-id="global"
      data-tooltip-content={name}
      aria-label={name}
      role="img"
    >
      <svg aria-hidden="true" className="h-4 w-4" width="16" height="16">
        <use href={`/assets/toolbox/sprite.svg#${option}`} />
      </svg>
    </Text>
  );
}
const documentFormatFeatures = [
  {
    title: {
      id: "FRtN8o" /* Documents & PDFs */,
    },
    icon: StackedCopyIcon,
    badges: ["Word", "Excel", "PowerPoint", "PDF"],
  },
  {
    title: {
      id: "DVdUTQ" /* CSV, JSON & XML files */,
    },
    icon: TableIcon,
    badges: ["CSV", "JSON", "XML"],
  },
  {
    title: {
      id: "swe_zN" /* Images, video & audio */,
    },
    icon: ImageIcon,
    badges: ["PNG, JPG & GIF", "FFmpeg"],
  },
  {
    title: {
      id: "kV3Y_p" /* Data analysis tools */,
    },
    icon: function ({
      className = "",
      width = "18px",
      height = "18px",
      ...rest
    }) {
      return (
        <SvgIcon
          className={className}
          width={width}
          height={height}
          viewBox="0 0 18 18"
          {...rest}
        >
          <g fill="currentColor">
            <rect
              height="12.5"
              width="2.5"
              fill="none"
              rx="1"
              ry="1"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              x="13.25"
              y="2.75"
            />
            <rect
              height="7.5"
              width="2.5"
              fill="none"
              rx="1"
              ry="1"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              x="7.75"
              y="7.75"
            />
            <rect
              height="3.5"
              width="2.5"
              fill="none"
              rx="1"
              ry="1"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              x="2.25"
              y="11.75"
            />
            <polyline
              fill="none"
              points="6.25 2.75 8.75 2.75 8.75 5.25"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <line
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              x1="8.5"
              x2="2.75"
              y1="3"
              y2="8.75"
            />
          </g>
        </SvgIcon>
      );
    },
    badges: ["pandas", "NumPy", "Matplotlib", "SQLite"],
  },
  {
    title: {
      id: "n37gFc" /* Visualizations & reports */,
    },
    icon: PieChartIcon,
    badges: ["Plotly", "Bokeh", "Jinja2"],
  },
  {
    title: {
      id: "0mLdy5" /* Python & JavaScript runtimes */,
    },
    icon: CodeFileIcon,
    badges: ["Python", "JavaScript"],
  },
];
import { PluginOAuthCredentialsFormView } from "./PluginOAuthCredentialsFormParts/PluginOAuthCredentialsFormView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ProseBlock } from "../components/common/ProseBlock.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
import { FieldTitle } from "../components/blocks/FieldTitle.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Text } from "../components/ui/Text.jsx";
function PluginOverview({ plugin }) {
  const matches = plugin.uuid === TOOLBOX_PLUGIN.uuid;
  const remarkPlugins = useMemo(
    () => [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks],
    [],
  );
  const components = useMemo(
    () => ({
      table: ({ node, inline, className, children, ...rest }) => (
        <Stack overflow="auto">
          <table className={className} {...rest}>
            {children}
          </table>
        </Stack>
      ),
      a: ({ node, inline, className, children, ...rest }) => (
        <a
          className={className}
          {...rest}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      ),
    }),
    [],
  );
  return (
    <Box
      fill={matches ? undefined : "mist"}
      padding={matches ? undefined : "4"}
      rounded={matches ? undefined : "xl"}
    >
      {plugin.deprecatedMessage ? (
        <div
          className={
            "prose prose-sm max-w-full bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded-lg mb-6 dark:bg-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-200 [&_ul]:list-disc [&_ul]:ms-5 [&_ul]:mb-2 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:underline [&_a]:text-yellow-700 dark:[&_a]:text-yellow-400 [&_a:hover]:text-yellow-800 dark:[&_a:hover]:text-yellow-300"
          }
        >
          <MathRenderer remarkPlugins={remarkPlugins} components={components}>
            {plugin.deprecatedMessage}
          </MathRenderer>
        </div>
      ) : null}
      {matches ? (
        <PluginOAuthCredentialsFormView />
      ) : (
        <ProseBlock>
          <MathRenderer remarkPlugins={remarkPlugins} components={components}>
            {plugin.overviewMarkdown}
          </MathRenderer>
        </ProseBlock>
      )}
    </Box>
  );
}
export { documentFormatFeatures, NameView };
export { PluginOAuthCredentialsForm };
export { PluginOverview };
