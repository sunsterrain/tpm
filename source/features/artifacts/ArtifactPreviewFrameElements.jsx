import { Stack } from "../../shared/ui/Stack.jsx";

export function ArtifactPreviewLayout({ fillViewport, ...props }) {
  return (
    <div
      className={fillViewport ? "flex h-full min-h-0 flex-col overflow-hidden" : ""}
      {...props}
    />
  );
}

export function ArtifactPreviewToolbar({ fillViewport, ...props }) {
  return (
    <div
      className={
        fillViewport
          ? "flex shrink-0 items-center gap-2 border-b border-slate-900/10 px-3 py-1.5 dark:border-white/10"
          : "text-center flex items-center justify-end gap-2 mb-2 sm:mt-2"
      }
      {...props}
    />
  );
}

export function ArtifactPreviewBody({ fillViewport, ...props }) {
  return (
    <Stack
      position="relative"
      className={fillViewport ? "min-h-0 flex-1 overflow-hidden" : "my-4"}
      {...props}
    />
  );
}

export function ArtifactPreviewPage({ fillViewport, ...props }) {
  return (
    <iframe
      sandbox="allow-scripts allow-modals"
      className={fillViewport ? "block h-full w-full border-0" : "w-full rounded-md"}
      {...props}
    />
  );
}
