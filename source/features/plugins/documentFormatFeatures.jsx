import { options } from "./pluginOAuthCredentialsFormConstants.js";
import { FormatIconFrame } from "./PluginOAuthCredentialsFormElements.jsx";
import { StackedCopyIcon } from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { TableIcon } from "../../shared/icons/VideoAndSpreadsheetIcons.jsx";
import { ImageIcon } from "../../shared/icons/ImageIcon.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { PieChartIcon } from "../../shared/icons/PieChartIcon.jsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.jsx";

export function DocumentFormatIcon({ name }) {
  const option = options[name];
  return (
    <FormatIconFrame
      data-tooltip-id="global"
      data-tooltip-content={name}
      aria-label={name}
      role="img"
    >
      <svg aria-hidden="true" className="h-4 w-4" width="16" height="16">
        <use href={`/assets/toolbox/sprite.svg#${option}`} />
      </svg>
    </FormatIconFrame>
  );
}

export const documentFormatFeatures = [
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
