import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";

export async function testCustomModel({
  probeCapabilities,
  importModelInfo,
  divRef,
  i18n,
  setLocked,
  setResponse,
  setVisionSupported,
  setPdfSupported,
  setExternalImageURLSupported,
  setSystemMessageSupported,
  setStreamOutputSupported,
  setThinkingSupported,
  setPromptCachingSupported,
  setProviderTools,
  setSupportedParameters,
  setPluginSupported,
  setText,
  setSelectedTabID,
}) {
  setLocked(true);
  setText("");
  setSelectedTabID("capabilities");
  requestAnimationFrame(() => {
    divRef.current?.scrollIntoView({
      block: "center",
      behavior: "smooth",
    });
  });
  setResponse({
    status: "testing",
    result: null,
  });
  try {
    const importedModelInfo = await importModelInfo();
    var probeCapabilitiesResult = await probeCapabilities(importedModelInfo);
    setSystemMessageSupported(!!probeCapabilitiesResult.systemMessageSupported);
    setStreamOutputSupported(!!probeCapabilitiesResult.streamOutputSupported);
    setPluginSupported(!!probeCapabilitiesResult.pluginSupported);
    setVisionSupported(!!probeCapabilitiesResult.visionSupported);
    setPdfSupported(!!probeCapabilitiesResult.pdfSupported);
    setExternalImageURLSupported(
      !!probeCapabilitiesResult.externalImageURLSupported,
    );
    setThinkingSupported(!!probeCapabilitiesResult.thinkingSupported);
    setPromptCachingSupported(!!probeCapabilitiesResult.promptCachingSupported);
    setProviderTools(probeCapabilitiesResult.providerTools || []);
    setSupportedParameters(probeCapabilitiesResult.supportedParameters || []);
  } catch (error) {
    console.error(error);
    setResponse({
      status: "failed",
      result: null,
    });
    setText(error.message || i18n._(somethingWentWrongMessage));
  } finally {
    setLocked(false);
  }
}
