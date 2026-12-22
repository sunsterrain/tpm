import * as React from "react";
import { messageFWsBTs, mapOpenRouterModel } from "../../Models.jsx";
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "../../providers/GeminiRequestAdapter.jsx";
import { customModelEditorHandler } from "../CustomModelEditorHandlers/customModelEditorHandler.jsx";
import { customModelEditorHandler2 } from "../CustomModelEditorHandlers/customModelEditorHandler2.jsx";
import { customModelEditorHandler3 } from "../CustomModelEditorHandlers/customModelEditorHandler3.jsx";
import { customModelEditorHandler4 } from "../CustomModelEditorHandlers/customModelEditorHandler4.jsx";
export function useCustomModelEditorHandleClickFiltered2({
  _,
  callback3,
  el,
  enabled,
  enabled2,
  error,
  i18n,
  record,
  runTestFromServer,
  setRecord2,
  setText,
  setText2,
  showPricingInput,
  showProxyOptions,
  src,
  state,
  state10,
  state11,
  state12,
  state13,
  state14,
  state15,
  state16,
  state17,
  state18,
  state19,
  state2,
  state20,
  state3,
  state5,
  state6,
  state7,
  state8,
  state9,
  value2,
  value3,
  value4,
  value5,
}) {
  let filtered2 = [
    {
      id: "authentication",
      label: _({
        id: "P8fBlG",
      }),
    },
    showPricingInput
      ? {
          id: "pricing",
          label: _({
            id: "aHCEmh",
          }),
        }
      : null,
    {
      id: "capabilities",
      label: _({
        id: "Qx7DM7",
      }),
    },
    {
      id: "advanced",
      label: _({
        id: "_XDceL",
      }),
    },
  ].filter(Boolean);
  let callback4 = (value) =>
    value.trim() === "" || Number.isNaN(Number(value)) ? null : Number(value);
  let options2 = {
    title: el,
    description: value2,
    iconUrl: src,
    endpoint: state2,
    id: state,
    modelID: value4,
    apiType: state3,
    contextLength: value3,
    headerRows:
      state7 === "no-auth"
        ? state5
        : [
            ...state8
              .filter((item) => item.key && item.value)
              .map((item) => ({
                ...item,
                isAuthHeader: true,
              })),
            ...state5,
          ],
    bodyRows: state6,
    skipAPIKey: true,
    pluginSupported: state9,
    visionSupported: state10,
    pdfSupported: state11,
    externalImageURLSupported: state12,
    systemMessageSupported: state13,
    streamOutputSupported: state14,
    thinkingSupported: state15,
    promptCachingSupported: state16,
    providerTools: state17,
    supportedParameters: state20,
    capabilitiesAutoCheck: enabled2,
    ...(showPricingInput
      ? {
          pricePerMillionTokens: {
            prompt: callback4(record.prompt),
            completion: callback4(record.completion),
            cache_creation: callback4(record.cache_creation),
            cache_read: callback4(record.cache_read),
          },
        }
      : {}),
    ...(showProxyOptions
      ? {
          useTypingMindProxy: enabled,
          expireTypingMindProxyAt:
            enabled && state18 ? Date.now() + 60 * state18 * 6e4 : null,
        }
      : {}),
  };
  React.useEffect(() => {
    error !== undefined && setText(error);
  }, [error]);
  React.useEffect(() => {
    state19 === "input-manually" && enabled2
      ? setRecord2((previousRecord2) => ({
          status:
            previousRecord2.status === "completed" ||
            previousRecord2.status === "failed"
              ? "idle"
              : previousRecord2.status,
          result: null,
        }))
      : setRecord2({
          status: "idle",
          result: null,
        });
  }, [
    state19,
    enabled2,
    state2,
    value4,
    state3,
    value3,
    state7,
    state8,
    state5,
    state6,
    enabled,
    state18,
  ]);
  let callback5 = (value) =>
    !!(
      value.headerRows?.length &&
      ["awsAccessKey", "awsSecretKey", "awsRegion"].every((item) =>
        value.headerRows.some(
          (headerRow) => headerRow.key === item && headerRow.value,
        ),
      )
    );
  let callback6 = async ({ modelInfo, messages, options = {} }) => {
    let modelID = modelInfo.modelID;
    if (runTestFromServer) {
      let response = await fetch("/api/hosted/run_test_completions", {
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
        let ErrorResult = Error(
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
  let callback7 = (value) =>
    customModelEditorHandler(
      {
        callback3,
        callback6,
        setRecord2,
      },
      value,
    );
  let callback9 = () =>
    customModelEditorHandler2({
      _,
      callback5,
      callback6,
      options2,
      runTestFromServer,
      setText2,
      showPricingInput,
      state19,
      state3,
      value5,
    });
  return {
    callback5,
    callback7,
    callback9,
    filtered2,
    options2,
  };
}
