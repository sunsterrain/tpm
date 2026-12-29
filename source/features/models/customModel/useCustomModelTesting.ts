import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import type { BodyRow, HeaderRow, Message, Model, Translate } from "../../../shared/types";
import { useEffect } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { requestModelCompletion } from "../../providers/requestModelCompletion.ts";
import { probeModelCapabilities } from "./probeModelCapabilities.ts";
import { importModelJson } from "./importModelJson.ts";
import type { ProviderTool } from "../../../shared/types";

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
}: {
  _: Translate;
  getParameterGroup: (apiType: string) => any;
  modelTitle: string;
  usesTypingMindProxy: boolean;
  capabilitiesAutoCheck: boolean;
  error: any;
  i18n: I18n;
  modelPricingEntry: {
    prompt: string;
    completion: string;
    cache_creation: string;
    cache_read: string;
  };
  runTestFromServer: any;
  setTestResponse: Dispatch<SetStateAction<{ status: string; result: null }>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setSelectedTabID: Dispatch<SetStateAction<string>>;
  showPricingInput: any;
  showProxyOptions: boolean;
  iconUrl: string;
  customModelID: string;
  visionSupported: boolean;
  pdfSupported: boolean;
  externalImageURLSupported: boolean;
  systemMessageSupported: boolean;
  streamOutputSupported: boolean;
  thinkingSupported: boolean;
  promptCachingSupported: boolean;
  providerTools: ProviderTool[];
  proxyExpiryHours: number | null;
  entryMethodID: string;
  endpoint: string;
  supportedParameters: any;
  apiType: string;
  filteredHeaderRows: HeaderRow[];
  bodyRows: BodyRow[];
  authType: string;
  authHeaderRows: HeaderRow[] | { id: string; key: string; value: string }[];
  pluginSupported: boolean;
  customModelDescription: string;
  contextLength: number;
  modelID: string;
  jsonText: string;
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
  const getCompletion = (completion: string) =>
    completion.trim() === "" || Number.isNaN(Number(completion)) ? null : Number(completion);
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
          previousRecord.status === "completed" || previousRecord.status === "failed"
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
  const hasAWSCredentials = (customModelInfo: any) =>
    !!(
      customModelInfo.headerRows?.length &&
      ["awsAccessKey", "awsSecretKey", "awsRegion"].every((item) =>
        customModelInfo.headerRows.some(
          (headerRow: HeaderRow) => headerRow.key === item && headerRow.value,
        ),
      )
    );
  const runModelTest = async ({
    modelInfo,
    messages,
    options = {},
  }: {
    modelInfo: Model;
    messages: Message[];
    options?: Record<string, any>;
  }) => {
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
        const testError: any = Error(
          (await response.json()).userMessage || i18n._(somethingWentWrongMessage as any),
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
  const handleProbeModelCapabilities = (modelInfo: Model) =>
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
