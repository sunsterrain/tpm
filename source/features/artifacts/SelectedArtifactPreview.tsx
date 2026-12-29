import type { ComponentProps, MouseEvent, ReactNode } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { ArtifactPreviewAndToolbar } from "./ArtifactPreviewAndToolbar.tsx";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../chat/conversation/MessageRendering.ts";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";
import { Trans } from "@lingui/react";
import type { createMarkdownComponents } from "../chat/conversation/markdown/createMarkdownComponents.tsx";

interface SelectedArtifactPreviewProps {
  selectedArtifact: any;
  artifactResult: { source: string; inputParams: any; title: string | boolean } | null;
  navbarItem: ReactNode;
  navbarTrailingActions: ReactNode;
  onUnpinArtifacts?: (event: MouseEvent<HTMLButtonElement>) => void;
  onShareArtifact?: (value: { source: any; inputParams: any }) => void;
  components: ReturnType<typeof createMarkdownComponents>;
  isSelectedArtifactMissing: boolean;
}

export function SelectedArtifactPreview({
  selectedArtifact,
  artifactResult,
  navbarItem,
  navbarTrailingActions,
  onUnpinArtifacts,
  onShareArtifact,
  components,
  isSelectedArtifactMissing,
}: SelectedArtifactPreviewProps) {
  return (
    <div className="flex flex-col h-full max-h-screen px-4 max-lg:pt-4 max-lg:[--artifact-panel-top-padding:1rem] overflow-auto relative">
      <div className="isolate">
        {selectedArtifact!.format === "html" ||
        selectedArtifact!.pluginResponse?.type === "render_html" ||
        selectedArtifact!.pluginResponse?.type === "html" ? (
          <ArtifactPreviewAndToolbar
            pluginName={selectedArtifact!.name}
            data={{
              source: artifactResult?.source || selectedArtifact!.pluginResponse?.data,
              options: selectedArtifact!.pluginResponse?.options,
              inputParams:
                artifactResult?.inputParams || selectedArtifact!.pluginResponse?.inputParams,
            }}
            contentHeight="max(400px, calc(100svh - 80px - var(--artifact-panel-top-padding, 0px)))"
            navbarItem={navbarItem}
            navbarTrailingActions={navbarTrailingActions}
            onUnpinArtifacts={onUnpinArtifacts}
            onShareArtifact={onShareArtifact!}
          />
        ) : selectedArtifact!.format === "markdown" ||
          selectedArtifact!.pluginResponse?.type === "render_markdown" ||
          selectedArtifact!.pluginResponse?.type === "markdown" ? (
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={components}
            contentHeight="max(400px, calc(100svh - 92px - var(--artifact-panel-top-padding, 0px)))"
            showNavbar={true}
            navbarItem={navbarItem}
            navbarTrailingActions={navbarTrailingActions}
            onUnpinArtifacts={onUnpinArtifacts}
          >
            {(selectedArtifact!.pluginResponse?.data || selectedArtifact!.content || "").replace(
              /\{\{FORMAT_NOTE\}\}[\s\S]*\{\{\/FORMAT_NOTE\}\}$/,
              "",
            )}
          </MathRenderer>
        ) : null}
      </div>
      {isSelectedArtifactMissing ? (
        <PluginViewHint>
          <div className="max-w-lg">
            <FeatureUpgradeNotice />
          </div>
          <ArtifactsPanelViewInChatButton
            data-element-id="artifacts-panel-view-in-chat-button"
            onClick={onUnpinArtifacts}
          >
            <Trans id="View plugin in chat" />
          </ArtifactsPanelViewInChatButton>
        </PluginViewHint>
      ) : null}
    </div>
  );
}

function PluginViewHint(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 w-full absolute p-4 text-center h-full top-0 start-0 bg-white/20 z-10 dark:bg-black/20 backdrop-blur-sm"
      {...props}
    />
  );
}

function ArtifactsPanelViewInChatButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      className="rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm px-2 py-1 border inline-flex border-transparent shadow-sm justify-center sm:text-sm focus:ring-blue-500"
      {...props}
    />
  );
}
