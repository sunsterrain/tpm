import { saveCustomModel } from "./saveCustomModel.js";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { testCustomModel } from "./testCustomModel.js";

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
}) {
  const handleSaveCustomModel = (customModelTestingOptions) =>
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
  const runLockedSave = async (save) => {
    setLocked(true);
    setErrorMessage("");
    try {
      await save();
    } catch (error) {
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
