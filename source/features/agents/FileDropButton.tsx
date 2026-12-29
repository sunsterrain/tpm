import { useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";

type FileDropButtonProps = Omit<ComponentProps<"button">, "onFilesDropped" | "disabled"> & {
  onFilesDropped: (files: FileList) => void;
  disabled: boolean;
};

/** Dashed button that opens the file picker, and takes files dropped on it. */
export function FileDropButton({ onFilesDropped, disabled, ...props }: FileDropButtonProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setIsDraggingOver(true);
      }}
      onDragLeave={() => setIsDraggingOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDraggingOver(false);
        if (!disabled) onFilesDropped(event.dataTransfer.files);
      }}
      {...props}
      className={joinClassNames(
        "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 transition-colors disabled:opacity-60",
        isDraggingOver
          ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10"
          : "border-slate-300 dark:border-white/15 hover:border-slate-400 dark:hover:border-white/25 bg-slate-50 dark:bg-white/5",
      )}
    />
  );
}
