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
    const probedCapabilities = await probeCapabilities(importedModelInfo);
    setSystemMessageSupported(!!probedCapabilities.systemMessageSupported);
    setStreamOutputSupported(!!probedCapabilities.streamOutputSupported);
    setPluginSupported(!!probedCapabilities.pluginSupported);
    setVisionSupported(!!probedCapabilities.visionSupported);
    setPdfSupported(!!probedCapabilities.pdfSupported);
    setExternalImageURLSupported(!!probedCapabilities.externalImageURLSupported);
    setThinkingSupported(!!probedCapabilities.thinkingSupported);
    setPromptCachingSupported(!!probedCapabilities.promptCachingSupported);
    setProviderTools(probedCapabilities.providerTools || []);
    setSupportedParameters(probedCapabilities.supportedParameters || []);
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
