import { v4 as uuidv4 } from "uuid";
import { checkEndpointReachability } from "../../providers/EndpointReachabilityCheck.jsx";
export async function importModelJson({
  _,
  callback5,
  callback6,
  customModelTestingOptions,
  runTestFromServer,
  setText2: setText,
  showPricingInput,
  id,
  apiType,
  value5,
}) {
  let modelInfo = customModelTestingOptions;
  if (id === "import-json") {
    (modelInfo = ((json) => {
      if (!json || json.length < 1)
        throw Error(
          _({
            id: "bTU6b0" /* Please enter JSON content! */,
          }),
        );
      let parsedJson = {};
      try {
        parsedJson = JSON.parse(json);
      } catch {
        throw Error(
          _({
            id: "DlNlmg" /* Invalid JSON! */,
          }),
        );
      }
      const filtered = [
        "title",
        parsedJson?.apiType === "bedrock-claude" ? null : "endpoint",
        "modelID",
        "apiType",
        "contextLength",
        "pluginSupported",
        "visionSupported",
      ].filter(Boolean);
      const items3 = ["key", "value"];
      const items4 = ["key", "value", "type"];
      if (
        !filtered.every((item) =>
          Object.prototype.hasOwnProperty.call(parsedJson, item),
        )
      ) {
        const found = filtered.find(
          (item) => !Object.prototype.hasOwnProperty.call(parsedJson, item),
        );
        throw Error(
          _({
            id: "lRVSrT" /* Missing required key: */,
          }) + ` ${found}`,
        );
      }
      if (
        parsedJson.headerRows &&
        parsedJson.headerRows.length > 0 &&
        !parsedJson.headerRows.every((headerRow) =>
          items3.every((item) => item in headerRow),
        )
      )
        throw Error(
          _({
            id: "ZHX2Nv" /* Each item of "headerRows" must include all required keys! */,
          }),
        );
      if (
        parsedJson.bodyRows &&
        parsedJson.bodyRows.length > 0 &&
        !parsedJson.bodyRows.every((bodyRow) =>
          items4.every((item) => item in bodyRow),
        )
      )
        throw Error(
          _({
            id: "OvyFOO" /* Each item of "bodyRows" must include all required keys! */,
          }),
        );
      if (parsedJson.apiType === "bedrock-claude" && !callback5(parsedJson))
        throw Error(
          _({
            id: "EsZXjW" /* For Bedrock Claude models, you must include "awsAccessKey", "awsSecretKey", "awsRegion" pr... */,
          }),
        );
      return parsedJson;
    })(value5)).id = uuidv4();
    modelInfo.skipAPIKey = true;
    if (!showPricingInput) {
      delete modelInfo.pricePerMillionTokens;
    }
    if (modelInfo?.headerRows) {
      modelInfo.headerRows.forEach((headerRow) => {
        headerRow.id = uuidv4();
      });
    }
    if (modelInfo?.bodyRows) {
      modelInfo.bodyRows.forEach((bodyRow) => {
        bodyRow.id = uuidv4();
      });
    }
  }
  if (
    id === "input-manually" &&
    apiType === "bedrock-claude" &&
    !callback5(customModelTestingOptions)
  )
    throw Error(
      _({
        id: "KtsNzw" /* "awsAccessKey", "awsSecretKey", "awsRegion" properties are required for Bedrock Claude mod... */,
      }),
    );
  const callback6Result = await callback6({
    modelInfo,
    messages: [
      {
        role: "user",
        content: 'Reply "1"',
      },
    ],
  });
  if (callback6Result && callback6Result.response?.content) return modelInfo;
  const endpoint = modelInfo.endpoint;
  if (callback6Result?.serverError?.code === "endpoint_not_allowed" && endpoint)
    throw Error(
      _({
        id: "68WwLM" /* Sorry, TypingMind AI Gateway does not support the endpoint "{endpointToCheck}" yet. Please... */,
        values: {
          endpointToCheck: endpoint,
        },
      }),
    );
  const isMissing = !!(
    modelInfo.useTypingMindProxy &&
    (modelInfo.expireTypingMindProxyAt === null ||
      Date.now() < modelInfo.expireTypingMindProxyAt)
  );
  if (
    !runTestFromServer &&
    !isMissing &&
    navigator.onLine &&
    endpoint &&
    (await checkEndpointReachability(endpoint)).isCORSBlocked
  ) {
    setText("advanced");
    throw Object.assign(
      Error(
        _({
          id: "cefIJ3" /* The API request was blocked by CORS. The endpoint doesn't allow direct browser requests. E... */,
        }),
      ),
    );
  }
  throw Error(
    callback6Result?.error ||
      _({
        id: "Yyo7E4" /* Unable to use the API. Check console logs and network requests for more information. */,
      }),
  );
}
