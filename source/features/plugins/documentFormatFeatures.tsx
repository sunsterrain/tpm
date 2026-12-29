import type { ComponentProps } from "react";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { DataAnalysisIcon } from "../../shared/icons/DataAnalysisIcon.tsx";
import { options } from "./pluginOAuthCredentialsFormConstants.ts";

import { StackedCopyIcon } from "../../shared/icons/StackedCopyIcon.tsx";
import { TableIcon } from "../../shared/icons/TableIcon.tsx";
import { ImageIcon } from "../../shared/icons/ImageIcon.tsx";
import { PieChartIcon } from "../../shared/icons/PieChartIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";

export function DocumentFormatIcon({ name }: { name: string }) {
  const option = options[name];
  return (
    <FormatIconFrame {...tooltip(name)} aria-label={name} role="img">
      <svg aria-hidden="true" className="h-4 w-4" width="16" height="16">
        <use href={`/assets/toolbox/sprite.svg#${option}`} />
      </svg>
    </FormatIconFrame>
  );
}

export const documentFormatFeatures = [
  {
    title: {
      id: "Documents & PDFs",
    },
    icon: StackedCopyIcon,
    badges: ["Word", "Excel", "PowerPoint", "PDF"],
  },
  {
    title: {
      id: "CSV, JSON & XML files",
    },
    icon: TableIcon,
    badges: ["CSV", "JSON", "XML"],
  },
  {
    title: {
      id: "Images, video & audio",
    },
    icon: ImageIcon,
    badges: ["PNG, JPG & GIF", "FFmpeg"],
  },
  {
    title: {
      id: "Data analysis tools",
    },
    icon: DataAnalysisIcon,
    badges: ["pandas", "NumPy", "Matplotlib", "SQLite"],
  },
  {
    title: {
      id: "Visualizations & reports",
    },
    icon: PieChartIcon,
    badges: ["Plotly", "Bokeh", "Jinja2"],
  },
  {
    title: {
      id: "Python & JavaScript runtimes",
    },
    icon: CodeFileIcon,
    badges: ["Python", "JavaScript"],
  },
];

function FormatIconFrame(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center h-6 w-6 shrink-0 rounded-full bg-white justify-center ring-1 ring-slate-200/70"
      {...props}
    />
  );
}
