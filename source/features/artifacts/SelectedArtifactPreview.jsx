import { Box } from "../../shared/ui/Box.jsx";
import {
  ArtifactsPanelColumn,
  PluginViewHint,
  ArtifactsPanelViewInChatButton,
} from "./ArtifactsPanelElements.jsx";
import { ArtifactPreviewAndToolbar } from "./ArtifactPreviewAndToolbar.jsx";
import { MathRenderer } from "../../shared/ui/MathRenderer.jsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../chat/conversation/MessageRendering.ts";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { Trans } from "@lingui/react";

export function SelectedArtifactPreview({
  selectedArtifact,
  artifactResult,
  navbarItem,
  navbarTrailingActions,
  onUnpinArtifacts,
  onShareArtifact,
  components,
  isSelectedArtifactMissing,
}) {
  return (
    <ArtifactsPanelColumn>
      <Box isolate>
        {selectedArtifact.format === "html" ||
        selectedArtifact.pluginResponse?.type === "render_html" ||
        selectedArtifact.pluginResponse?.type === "html" ? (
          <ArtifactPreviewAndToolbar
            pluginName={selectedArtifact.name}
            data={{
              source: artifactResult?.source || selectedArtifact.pluginResponse?.data,
              options: selectedArtifact.pluginResponse?.options,
              inputParams:
                artifactResult?.inputParams || selectedArtifact.pluginResponse?.inputParams,
            }}
            contentHeight="max(400px, calc(100svh - 80px - var(--artifact-panel-top-padding, 0px)))"
            navbarItem={navbarItem}
            navbarTrailingActions={navbarTrailingActions}
            onUnpinArtifacts={onUnpinArtifacts}
            onShareArtifact={onShareArtifact}
          />
        ) : selectedArtifact.format === "markdown" ||
          selectedArtifact.pluginResponse?.type === "render_markdown" ||
          selectedArtifact.pluginResponse?.type === "markdown" ? (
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
            {(selectedArtifact.pluginResponse?.data || selectedArtifact.content || "").replace(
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
