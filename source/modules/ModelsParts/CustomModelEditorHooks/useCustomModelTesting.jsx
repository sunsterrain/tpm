import { useEffect } from "react";
import { messageFWsBTs } from "../../Models.jsx";
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "../../providers/GeminiRequestAdapter.jsx";
import { probeModelCapabilities } from "../CustomModelEditorHandlers/probeModelCapabilities.jsx";
import { importModelJson } from "../CustomModelEditorHandlers/importModelJson.jsx";
import "../CustomModelEditorHandlers/saveCustomModel.jsx";
import "../CustomModelEditorHandlers/testCustomModel.jsx";
export function useCustomModelTesting({
  _,
  getParameterGroup,
  el,
  enabled,
  enabled2,
  error,
  i18n,
  modelPricingEntry,
  runTestFromServer,
  setRecord2: setRecord,
  setText,
  setText2,
  showPricingInput,
  showProxyOptions,
  src,
  state,
  visionSupported,
  pdfSupported,
  externalImageURLSupported,
  systemMessageSupported,
  streamOutputSupported,
  thinkingSupported,
  promptCachingSupported,
  providerTools,
  state18: proxyExpiryHours,
  id,
  endpoint,
  supportedParameters,
  apiType,
  filteredHeaderRows,
  bodyRows,
  state7: authType,
  filtered,
  pluginSupported,
  customModelDescription,
  contextLength,
  modelID,
  value5: jsonText,
}) {
  const filtered2 = [
    {
      id: "authentication",
      label: _({
        id: "P8fBlG" /* Authentication */,
      }),
    },
    showPricingInput
      ? {
          id: "pricing",
          label: _({
            id: "aHCEmh" /* Pricing */,
          }),
        }
      : null,
    {
      id: "capabilities",
      label: _({
        id: "Qx7DM7" /* Capabilities */,
      }),
    },
    {
      id: "advanced",
      label: _({
        id: "_XDceL" /* Request Options */,
      }),
    },
  ].filter(Boolean);
  const getCompletion = (completion) =>
    completion.trim() === "" || Number.isNaN(Number(completion))
      ? null
      : Number(completion);
  const customModelTestingOptions = {
    title: el,
    description: customModelDescription,
    iconUrl: src,
    endpoint,
    id: state,
    modelID,
    apiType,
    contextLength,
    headerRows:
      authType === "no-auth"
        ? filteredHeaderRows
        : [
            ...filtered
              .filter((item) => item.key && item.value)
              .map((item) => ({
                ...item,
                isAuthHeader: true,
              })),
            ...filteredHeaderRows,
          ],
    bodyRows,
    skipAPIKey: true,
    pluginSupported,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    supportedParameters,
    capabilitiesAutoCheck: enabled2,
    ...(showPricingInput
      ? {
          pricePerMillionTokens: {
            prompt: getCompletion(modelPricingEntry.prompt),
            completion: getCompletion(modelPricingEntry.completion),
            cache_creation: getCompletion(modelPricingEntry.cache_creation),
            cache_read: getCompletion(modelPricingEntry.cache_read),
          },
        }
      : {}),
    ...(showProxyOptions
      ? {
          useTypingMindProxy: enabled,
          expireTypingMindProxyAt:
            enabled && proxyExpiryHours
              ? Date.now() + 60 * proxyExpiryHours * 6e4
              : null,
        }
      : {}),
  };
  useEffect(() => {
    if (error !== undefined) {
      setText(error);
    }
  }, [error]);
  useEffect(() => {
    if (id === "input-manually" && enabled2) {
      setRecord((previousRecord) => ({
        status:
          previousRecord.status === "completed" ||
          previousRecord.status === "failed"
            ? "idle"
            : previousRecord.status,
        result: null,
      }));
    } else {
      setRecord({
        status: "idle",
        result: null,
      });
    }
  }, [
    id,
    enabled2,
    endpoint,
    modelID,
    apiType,
    contextLength,
    authType,
    filtered,
    filteredHeaderRows,
    bodyRows,
    enabled,
    proxyExpiryHours,
  ]);
  const hasAWSCredentials = (customModelInfo) =>
    !!(
      customModelInfo.headerRows?.length &&
      ["awsAccessKey", "awsSecretKey", "awsRegion"].every((item) =>
        customModelInfo.headerRows.some(
          (headerRow) => headerRow.key === item && headerRow.value,
        ),
      )
    );
  const runModelTest = async ({ modelInfo, messages, options = {} }) => {
    const modelID = modelInfo.modelID;
    if (runTestFromServer) {
      const response = await fetch("/api/hosted/run_test_completions", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          model: modelID,
          modelInfo,
          messages,
          options,
        }),
      });
      if (!response.ok) {
        const ErrorResult = Error(
          (await response.json()).userMessage || i18n._(messageFWsBTs),
        );
        ErrorResult.status = response.status;
        throw ErrorResult;
      }
      return await response.json();
    }
    return await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
      model: modelID,
      modelInfo,
      messages,
      options,
    });
  };
  const handleProbeModelCapabilities = (modelInfo) =>
    probeModelCapabilities(
      {
        getParameterGroup,
        callback6: runModelTest,
        setRecord2: setRecord,
      },
      modelInfo,
    );
  const handleImportModelJson = () =>
    importModelJson({
      _,
      callback5: hasAWSCredentials,
      callback6: runModelTest,
      customModelTestingOptions,
      runTestFromServer,
      setText2,
      showPricingInput,
      id,
      apiType,
      value5: jsonText,
    });
  return {
    callback5: hasAWSCredentials,
    handleProbeModelCapabilities,
    handleImportModelJson,
    filtered2,
    customModelTestingOptions,
  };
}
