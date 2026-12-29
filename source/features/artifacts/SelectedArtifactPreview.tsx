import { Box } from "../../shared/ui/Box.tsx";
import {
  ArtifactsPanelColumn,
  PluginViewHint,
  ArtifactsPanelViewInChatButton,
} from "./ArtifactsPanelElements.tsx";
import { ArtifactPreviewAndToolbar } from "./ArtifactPreviewAndToolbar.tsx";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../chat/conversation/MessageRendering.ts";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";
import { Trans } from "@lingui/react";
import type { createMarkdownComponents } from "../chat/conversation/markdown/createMarkdownComponents.tsx";
import type { MouseEvent, ReactNode } from "react";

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
    <ArtifactsPanelColumn>
      <Box isolate>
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
      </Box>
      {isSelectedArtifactMissing ? (
        <PluginViewHint>
          <Box maxWidth="lg">
            <FeatureUpgradeNotice />
          </Box>
          <ArtifactsPanelViewInChatButton
            data-element-id="artifacts-panel-view-in-chat-button"
            onClick={onUnpinArtifacts}
          >
            <Trans id="xZykeZ" /* View plugin in chat */ />
          </ArtifactsPanelViewInChatButton>
        </PluginViewHint>
      ) : null}
    </ArtifactsPanelColumn>
  );
}
