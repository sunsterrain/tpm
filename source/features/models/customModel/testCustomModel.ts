import type { I18n } from "@lingui/core";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";

export async function testCustomModel({
  probeCapabilities,
  importModelInfo,
  divRef,
  i18n,
  setLocked,
  setTestResponse,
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
  setErrorMessage,
  setSelectedTabID,
}: {
  probeCapabilities: any;
  importModelInfo: any;
  divRef: { current: any };
  i18n: I18n;
  setLocked: (value: any) => void;
  setTestResponse: (value: any) => void;
  setVisionSupported: (value: any) => void;
  setPdfSupported: (value: any) => void;
  setExternalImageURLSupported: (value: any) => void;
  setSystemMessageSupported: (value: any) => void;
  setStreamOutputSupported: (value: any) => void;
  setThinkingSupported: (value: any) => void;
  setPromptCachingSupported: (value: any) => void;
  setProviderTools: (value: any) => void;
  setSupportedParameters: (value: any) => void;
  setPluginSupported: (value: any) => void;
  setErrorMessage: (value: any) => void;
  setSelectedTabID: (value: any) => void;
}) {
  setLocked(true);
  setErrorMessage("");
  setSelectedTabID("capabilities");
  requestAnimationFrame(() => {
    divRef.current?.scrollIntoView({
      block: "center",
      behavior: "smooth",
    });
  });
  setTestResponse({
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
  } catch (error: any) {
    console.error(error);
    setTestResponse({
      status: "failed",
      result: null,
    });
    setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
  } finally {
    setLocked(false);
  }
}
