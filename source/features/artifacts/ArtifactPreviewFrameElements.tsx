import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

type ArtifactPreviewLayoutProps = Omit<ComponentProps<"div">, "fillViewport"> & {
  fillViewport: boolean;
};

export function ArtifactPreviewLayout({ fillViewport, ...props }: ArtifactPreviewLayoutProps) {
  return (
    <div
      className={fillViewport ? "flex h-full min-h-0 flex-col overflow-hidden" : ""}
      {...props}
    />
  );
}

type ArtifactPreviewToolbarProps = Omit<ComponentProps<"div">, "fillViewport"> & {
  fillViewport: boolean;
};

export function ArtifactPreviewToolbar({ fillViewport, ...props }: ArtifactPreviewToolbarProps) {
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

export function ArtifactPreviewBody({
  fillViewport,
  ...props
}: Omit<StackProps, "fillViewport"> & { fillViewport: boolean }) {
  return (
    <Stack
      position="relative"
      className={fillViewport ? "min-h-0 flex-1 overflow-hidden" : "my-4"}
      {...props}
    />
  );
}

type ArtifactPreviewPageProps = Omit<ComponentProps<"iframe">, "fillViewport"> & {
  fillViewport: boolean;
};

export function ArtifactPreviewPage({ fillViewport, ...props }: ArtifactPreviewPageProps) {
  return (
    <iframe
      sandbox="allow-scripts allow-modals"
      className={fillViewport ? "block h-full w-full border-0" : "w-full rounded-md"}
      {...props}
    />
  );
}
