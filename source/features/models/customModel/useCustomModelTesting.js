import { useEffect } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { requestModelCompletion } from "../../providers/requestModelCompletion.js";
import { probeModelCapabilities } from "./probeModelCapabilities.js";
import { importModelJson } from "./importModelJson.js";

export function useCustomModelTesting({
  _,
  getParameterGroup,
  modelTitle,
  usesTypingMindProxy: useTypingMindProxy,
  capabilitiesAutoCheck,
  error,
  i18n,
  modelPricingEntry,
  runTestFromServer,
  setTestResponse,
  setErrorMessage,
  setSelectedTabID,
  showPricingInput,
  showProxyOptions,
  iconUrl,
  customModelID,
  visionSupported,
  pdfSupported,
  externalImageURLSupported,
  systemMessageSupported,
  streamOutputSupported,
  thinkingSupported,
  promptCachingSupported,
  providerTools,
  proxyExpiryHours,
  entryMethodID,
  endpoint,
  supportedParameters,
  apiType,
  filteredHeaderRows,
  bodyRows,
  authType,
  authHeaderRows,
  pluginSupported,
  customModelDescription,
  contextLength,
  modelID,
  jsonText,
}) {
  const tabList = [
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
    title: modelTitle,
    description: customModelDescription,
    iconUrl: iconUrl,
    endpoint,
    id: customModelID,
    modelID,
    apiType,
    contextLength,
    headerRows:
      authType === "no-auth"
        ? filteredHeaderRows
        : [
            ...authHeaderRows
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
    capabilitiesAutoCheck,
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
          useTypingMindProxy,
          expireTypingMindProxyAt:
            useTypingMindProxy && proxyExpiryHours
              ? Date.now() + 60 * proxyExpiryHours * 60_000
              : null,
        }
      : {}),
  };
  useEffect(() => {
    if (error !== undefined) {
      setErrorMessage(error);
    }
  }, [error]);
  useEffect(() => {
    if (entryMethodID === "input-manually" && capabilitiesAutoCheck) {
      setTestResponse((previousRecord) => ({
        status:
          previousRecord.status === "completed" ||
          previousRecord.status === "failed"
            ? "idle"
            : previousRecord.status,
        result: null,
      }));
    } else {
      setTestResponse({
        status: "idle",
        result: null,
      });
    }
  }, [
    entryMethodID,
    capabilitiesAutoCheck,
    endpoint,
    modelID,
    apiType,
    contextLength,
    authType,
    authHeaderRows,
    filteredHeaderRows,
    bodyRows,
    useTypingMindProxy,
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
        const testError = Error(
          (await response.json()).userMessage ||
            i18n._(somethingWentWrongMessage),
        );
        testError.status = response.status;
        throw testError;
      }
      return await response.json();
    }
    return await requestModelCompletion({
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
        runModelTest,
        setTestResponse,
      },
      modelInfo,
    );
  const handleImportModelJson = () =>
    importModelJson({
      _,
      hasAWSCredentials,
      runModelTest,
      customModelTestingOptions,
      runTestFromServer,
      setSelectedTabID,
      showPricingInput,
      entryMethodID,
      apiType,
      jsonText,
    });
  return {
    hasAWSCredentials,
    handleProbeModelCapabilities,
    handleImportModelJson,
    tabList,
    customModelTestingOptions,
  };
}
