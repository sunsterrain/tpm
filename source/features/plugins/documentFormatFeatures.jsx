import { DataAnalysisIcon } from "../../shared/icons/DataAnalysisIcon.jsx";
import { options } from "./pluginOAuthCredentialsFormConstants.js";
import { FormatIconFrame } from "./PluginOAuthCredentialsFormElements.jsx";
import { StackedCopyIcon } from "../../shared/icons/StackedCopyIcon.jsx";
import { TableIcon } from "../../shared/icons/TableIcon.jsx";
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
    icon: DataAnalysisIcon,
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
