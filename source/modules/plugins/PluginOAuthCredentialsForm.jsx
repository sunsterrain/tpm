import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { PieChartIcon } from "../icons/PieChartIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { MathRenderer } from "../MathRenderer.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import "../icons/OpenPackageIcon.jsx";
import { StackedCopyIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import "../icons/ShieldIcon.jsx";
import { TableIcon } from "../icons/VideoAndSpreadsheetIcons.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
let text =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";
function PluginOAuthCredentialsForm({
  getCallbackURL,
  oauthCredentials,
  disabled,
  onUpdated,
  sharedOAuthConnection,
}) {
  let { _: _ } = useLingui(),
    clientID = oauthCredentials?.clientID || "",
    clientSecret = oauthCredentials?.clientSecret || "",
    [value, setValue] = React.useState(clientID),
    [value2, setValue2] = React.useState(clientSecret),
    isMissing =
      !sharedOAuthConnection && (value !== clientID || value2 !== clientSecret);
  return (
    <Stack layout="column" gap="4">
      {sharedOAuthConnection ? (
        <p className="text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-white/5 rounded-xl p-4">
          <Trans id="Uq12gN" />
        </p>
      ) : null}
      <Stack space="2">
        {getCallbackURL ? (
          <Stack layout="column" gap="2">
            <div>
              <FieldLabel layout="block" scale="sm" weight="medium" leading="6">
                <Trans id="cPsPnt" />
              </FieldLabel>
              <MutedCaptionBlock>
                <Trans id="0WKTdg" />
              </MutedCaptionBlock>
            </div>
            <input
              data-element-id="plugins-oauth-credentials-redirect-url-input"
              className={text}
              type="text"
              value={getCallbackURL()}
              readOnly={true}
            />
          </Stack>
        ) : null}
        <Stack layout="column" gap="2">
          <div>
            <FieldLabel layout="block" scale="sm" weight="medium" leading="6">
              <Trans id="FHJMtd" />
            </FieldLabel>
            <MutedCaptionBlock>
              <Trans id="adLo0Q" />
            </MutedCaptionBlock>
          </div>
          <input
            data-element-id="plugins-oauth-credentials-client-id-input"
            className={text}
            type="text"
            autoCorrect="off"
            autoComplete="off"
            placeholder={_({
              id: "FHJMtd",
            })}
            disabled={disabled}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </Stack>
        <Stack layout="column" gap="2">
          <div>
            <FieldLabel layout="block" scale="sm" weight="medium" leading="6">
              <Trans id="EAEmSC" />
            </FieldLabel>
            <MutedCaptionBlock>
              <Trans id="oKCuHn" />
            </MutedCaptionBlock>
          </div>
          <SecretInput
            data-element-id="plugins-oauth-credentials-client-secret-input"
            className={text}
            placeholder={_({
              id: "uDlpb7",
            })}
            disabled={disabled}
            value={value2}
            onChange={setValue2}
          />
        </Stack>
      </Stack>
      <Stack layout="row" align="center" gap="2">
        <ThemedButton
          data-element-id="plugins-oauth-credentials-save-button"
          onClick={() => {
            onUpdated({
              clientID: value,
              clientSecret: value2,
            });
          }}
          theme="blue"
          className="w-fit"
          disabled={disabled || !isMissing}
        >
          <Trans id="YqNpok" />
        </ThemedButton>
        {isMissing ? (
          <ThemedButton
            data-element-id="plugins-oauth-credentials-discard-button"
            onClick={() => {
              setValue(clientID);
              setValue2(clientSecret);
            }}
            theme="transparent"
            disabled={disabled}
          >
            <Trans id="3EbjfR" />
          </ThemedButton>
        ) : null}
      </Stack>
    </Stack>
  );
}
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
let options = {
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
  let option = options[name];
  return (
    <span
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-200/70"
      data-tooltip-id="global"
      data-tooltip-content={name}
      aria-label={name}
      role="img"
    >
      <svg aria-hidden="true" className="h-4 w-4" width="16" height="16">
        <use href={`/assets/toolbox/sprite.svg#${option}`} />
      </svg>
    </span>
  );
}
let documentFormatFeatures = [
  {
    title: {
      id: "FRtN8o",
    },
    icon: StackedCopyIcon,
    badges: ["Word", "Excel", "PowerPoint", "PDF"],
  },
  {
    title: {
      id: "DVdUTQ",
    },
    icon: TableIcon,
    badges: ["CSV", "JSON", "XML"],
  },
  {
    title: {
      id: "swe_zN",
    },
    icon: ImageIcon,
    badges: ["PNG, JPG & GIF", "FFmpeg"],
  },
  {
    title: {
      id: "kV3Y_p",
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
      id: "n37gFc",
    },
    icon: PieChartIcon,
    badges: ["Plotly", "Bokeh", "Jinja2"],
  },
  {
    title: {
      id: "0mLdy5",
    },
    icon: CodeFileIcon,
    badges: ["Python", "JavaScript"],
  },
];
import { PluginOAuthCredentialsFormView } from "./PluginOAuthCredentialsFormParts/PluginOAuthCredentialsFormView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
import { ProseBlock } from "../components/common/ProseBlock.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
var ToolboxSection6 = ToolboxSection6Import;
function PluginOverview({ plugin }) {
  let matches = plugin.uuid === ToolboxSection6.f.uuid,
    remarkPlugins = React.useMemo(
      () => [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks],
      [],
    ),
    components = React.useMemo(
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
    <div
      className={
        matches ? undefined : "bg-slate-50 dark:bg-white/5 p-4 rounded-xl"
      }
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
    </div>
  );
}
export { ChatRuntimeContextApi, documentFormatFeatures, NameView };
export { PluginOAuthCredentialsForm };
export { PluginOverview };
