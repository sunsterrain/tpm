import type { I18n } from "@lingui/core";
import { saveCustomModel } from "./saveCustomModel.ts";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { testCustomModel } from "./testCustomModel.ts";

/** Test and save the custom model. */
export function createCustomModelSaving({
  _,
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
  _: any;
  setModelTitle: (value: any) => void;
  getParameterGroup: (...args: any[]) => any;
  hasAWSCredentials: any;
  modelTitle: any;
  isAutoCheckInitiallyOn: boolean;
  isExistingModel: boolean;
  onAdd: (...args: any[]) => any;
  onClose: (...args: any[]) => any;
  onUpdate: (...args: any[]) => any;
  setUsesTypingMindProxy: (value: any) => void;
  setCapabilitiesAutoCheck: (value: any) => void;
  setModelPricingEntry: (value: any) => void;
  setIconUrl: (value: any) => void;
  setCustomModelID: (value: any) => void;
  setExternalImageURLSupported: (value: any) => void;
  setProxyExpiryHours: (value: any) => void;
  setEndpoint: (value: any) => void;
  setSupportedParameters: (value: any) => void;
  setApiType: (value: any) => void;
  setUseProxy: (value: any) => void;
  setFilteredHeaderRows: (value: any) => void;
  setBodyRows: (value: any) => void;
  setErrorMessage: (value: any) => void;
  setCustomModelDescription: (value: any) => void;
  setContextLength: (value: any) => void;
  setModelID: (value: any) => void;
  entryMethodID: string;
  endpoint: any;
  apiType: string;
  modelID: string;
  setLocked: (value: any) => void;
  i18n: I18n;
  handleImportModelJson: (...args: any[]) => any;
  handleProbeModelCapabilities: (...args: any[]) => any;
  divRef: { current: any };
  setTestResponse: (value: any) => void;
  setVisionSupported: (value: any) => void;
  setPdfSupported: (value: any) => void;
  setSystemMessageSupported: (value: any) => void;
  setStreamOutputSupported: (value: any) => void;
  setThinkingSupported: (value: any) => void;
  setPromptCachingSupported: (value: any) => void;
  setProviderTools: (value: any) => void;
  setPluginSupported: (value: any) => void;
  setSelectedTabID: (value: any) => void;
  customModelTestingOptions: any;
  capabilitiesAutoCheck: any;
  testResponse: any;
}) {
  const handleSaveCustomModel = (customModelTestingOptions: any) =>
    saveCustomModel(
      {
        _,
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
  const runLockedSave = async (save: any) => {
    setLocked(true);
    setErrorMessage("");
    try {
      await save();
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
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
