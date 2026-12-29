import type { Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { saveCustomModel } from "./saveCustomModel.ts";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { testCustomModel } from "./testCustomModel.ts";

/** Test and save the custom model. */
export function createCustomModelSaving({
  translate,
  setModelTitle,
  getParameterGroup,
  hasAWSCredentials,
  modelTitle,
  isAutoCheckInitiallyOn,
  isExistingModel,
  onAdd,
  onClose,
  onUpdate,
  setUsesTypingMindProxy,
  setCapabilitiesAutoCheck,
  setModelPricingEntry,
  setIconUrl,
  setCustomModelID,
  setExternalImageURLSupported,
  setProxyExpiryHours,
  setEndpoint,
  setSupportedParameters,
  setApiType,
  setUseProxy,
  setFilteredHeaderRows,
  setBodyRows,
  setErrorMessage,
  setCustomModelDescription,
  setContextLength,
  setModelID,
  entryMethodID,
  endpoint,
  apiType,
  modelID,
  setLocked,
  i18n,
  handleImportModelJson,
  handleProbeModelCapabilities,
  divRef,
  setTestResponse,
  setVisionSupported,
  setPdfSupported,
  setSystemMessageSupported,
  setStreamOutputSupported,
  setThinkingSupported,
  setPromptCachingSupported,
  setProviderTools,
  setPluginSupported,
  setSelectedTabID,
  customModelTestingOptions,
  capabilitiesAutoCheck,
  testResponse,
}: {
  translate: Translate;
  setModelTitle: Dispatch<any>;
  getParameterGroup: (apiType: string) => any;
  hasAWSCredentials: (customModelInfo: any[]) => void;
  modelTitle: string;
  isAutoCheckInitiallyOn: boolean;
  isExistingModel: boolean;
  onAdd: () => void;
  onClose: () => void;
  onUpdate: (changes: Record<string, any>) => void;
  setUsesTypingMindProxy: Dispatch<any>;
  setCapabilitiesAutoCheck: Dispatch<any>;
  setModelPricingEntry: Dispatch<
    SetStateAction<{
      prompt: string;
      completion: string;
      cache_creation: string;
      cache_read: string;
    }>
  >;
  setIconUrl: Dispatch<any>;
  setCustomModelID: Dispatch<any>;
  setExternalImageURLSupported: Dispatch<any>;
  setProxyExpiryHours: Dispatch<SetStateAction<number | null>>;
  setEndpoint: Dispatch<any>;
  setSupportedParameters: Dispatch<any>;
  setApiType: Dispatch<any>;
  setUseProxy: Dispatch<any>;
  setFilteredHeaderRows: Dispatch<any>;
  setBodyRows: Dispatch<any>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setCustomModelDescription: Dispatch<any>;
  setContextLength: Dispatch<any>;
  setModelID: Dispatch<any>;
  entryMethodID: string;
  endpoint: string;
  apiType: string;
  modelID: string;
  setLocked: (value: boolean) => void;
  i18n: I18n;
  handleImportModelJson: () => Promise<Record<string, any>>;
  handleProbeModelCapabilities: (...args: any[]) => any;
  divRef: { current: any };
  setTestResponse: Dispatch<SetStateAction<{ status: string; result: null }>>;
  setVisionSupported: Dispatch<any>;
  setPdfSupported: Dispatch<any>;
  setSystemMessageSupported: Dispatch<any>;
  setStreamOutputSupported: Dispatch<any>;
  setThinkingSupported: Dispatch<any>;
  setPromptCachingSupported: Dispatch<any>;
  setProviderTools: Dispatch<any>;
  setPluginSupported: Dispatch<any>;
  setSelectedTabID: Dispatch<SetStateAction<string>>;
  customModelTestingOptions: Record<string, any>;
  capabilitiesAutoCheck: boolean;
  testResponse: { status: string; result: null };
}) {
  const handleSaveCustomModel = (customModelTestingOptions: Record<string, any>) =>
    saveCustomModel(
      {
        translate,
        setModelTitle,
        getParameterGroup,
        hasAWSCredentials,
        modelTitle,
        isAutoCheckInitiallyOn,
        isExistingModel,
        onAdd,
        onClose,
        onUpdate,
        setUsesTypingMindProxy,
        setCapabilitiesAutoCheck,
        setModelPricingEntry,
        setIconUrl,
        setCustomModelID,
        setExternalImageURLSupported,
        setProxyExpiryHours,
        setEndpoint,
        setSupportedParameters,
        setApiType,
        setUseProxy,
        setFilteredHeaderRows,
        setBodyRows,
        setErrorMessage,
        setCustomModelDescription,
        setContextLength,
        setModelID,
        entryMethodID,
        endpoint,
        apiType,
        modelID,
      },
      customModelTestingOptions,
    );
  // Locks the form while a save runs and shows the message of anything that goes wrong.
  const runLockedSave = async (save: () => void) => {
    setLocked(true);
    setErrorMessage("");
    try {
      await save();
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || i18n._(somethingWentWrongMessage as any));
    } finally {
      setLocked(false);
    }
  };
  const importAndSaveCustomModel = () =>
    runLockedSave(async () => handleSaveCustomModel(await handleImportModelJson()));
  const handleTestCustomModel = () =>
    testCustomModel({
      probeCapabilities: handleProbeModelCapabilities,
      importModelInfo: handleImportModelJson,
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
    });
  const saveTestedCustomModel = () =>
    runLockedSave(() => handleSaveCustomModel(customModelTestingOptions));
  const testOrSaveCustomModel = async () => {
    if (entryMethodID === "input-manually" && capabilitiesAutoCheck) {
      if (testResponse.status === "completed") {
        await saveTestedCustomModel();
      } else {
        await handleTestCustomModel();
      }
    } else {
      await importAndSaveCustomModel();
    }
  };
  return { importAndSaveCustomModel, testOrSaveCustomModel };
}
