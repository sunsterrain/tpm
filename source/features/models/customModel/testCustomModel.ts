import type { Dispatch, SetStateAction } from "react";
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
  probeCapabilities: (...args: any[]) => any;
  importModelInfo: () => any;
  divRef: { current: any };
  i18n: I18n;
  setLocked: (value: boolean) => void;
  setTestResponse: (value: { status: string; result: null; }) => void;
  setVisionSupported: (value: boolean) => void;
  setPdfSupported: (value: boolean) => void;
  setExternalImageURLSupported: (value: boolean) => void;
  setSystemMessageSupported: (value: boolean) => void;
  setStreamOutputSupported: (value: boolean) => void;
  setThinkingSupported: (value: boolean) => void;
  setPromptCachingSupported: (value: boolean) => void;
  setProviderTools: (value: string) => void;
  setSupportedParameters: (value: string) => void;
  setPluginSupported: (value: boolean) => void;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setSelectedTabID: (value: string) => void;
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
    setErrorMessage(error.message || i18n._(somethingWentWrongMessage as any));
  } finally {
    setLocked(false);
  }
}
