import type { BodyRow, HeaderRow, Translate } from "../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { checkEndpointReachability } from "../../providers/checkEndpointReachability.ts";

export async function importModelJson({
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
}: {
  _: Translate;
  hasAWSCredentials: (customModelInfo: Record<string, any>) => boolean;
  runModelTest: (...args: any[]) => any;
  customModelTestingOptions: Record<string, any>;
  runTestFromServer: () => any;
  setSelectedTabID: (value: string) => void;
  showPricingInput: (...args: any[]) => any;
  entryMethodID: string;
  apiType: string;
  jsonText: string;
}) {
  let modelInfo = customModelTestingOptions;
  if (entryMethodID === "import-json") {
    const parseModelJSON = (json: string) => {
      if (!json || json.length < 1)
        throw Error(
          _({
            id: "bTU6b0" /* Please enter JSON content! */,
          }),
        );
      let parsedJson: Record<string, any> = {};
      try {
        parsedJson = JSON.parse(json);
      } catch {
        throw Error(
          _({
            id: "DlNlmg" /* Invalid JSON! */,
          }),
        );
      }
      const requiredKeys = [
        "title",
        parsedJson?.apiType === "bedrock-claude" ? null : "endpoint",
        "modelID",
        "apiType",
        "contextLength",
        "pluginSupported",
        "visionSupported",
      ].filter(Boolean);
      const headerKeys = ["key", "value"];
      const bodyKeys = ["key", "value", "type"];
      if (
        !requiredKeys.every((item: any) => Object.prototype.hasOwnProperty.call(parsedJson, item))
      ) {
        const matchingModel = requiredKeys.find(
          (item: any) => !Object.prototype.hasOwnProperty.call(parsedJson, item),
        );
        throw Error(
          _({
            id: "lRVSrT" /* Missing required key: */,
          }) + ` ${matchingModel}`,
        );
      }
      if (
        parsedJson.headerRows &&
        parsedJson.headerRows.length > 0 &&
        !parsedJson.headerRows.every((headerRow: HeaderRow) =>
          headerKeys.every((headerKey) => headerKey in headerRow),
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
        !parsedJson.bodyRows.every((bodyRow: BodyRow) =>
          bodyKeys.every((bodyKey) => bodyKey in bodyRow),
        )
      )
        throw Error(
          _({
            id: "OvyFOO" /* Each item of "bodyRows" must include all required keys! */,
          }),
        );
      if (parsedJson.apiType === "bedrock-claude" && !hasAWSCredentials(parsedJson))
        throw Error(
          _({
            id: "EsZXjW" /* For Bedrock Claude models, you must include "awsAccessKey", "awsSecretKey", "awsRegion" pr... */,
          }),
        );
      return parsedJson;
    };
    modelInfo = parseModelJSON(jsonText);
    modelInfo.id = uuidv4();
    modelInfo.skipAPIKey = true;
    if (!showPricingInput) {
      delete modelInfo.pricePerMillionTokens;
    }
    if (modelInfo?.headerRows) {
      modelInfo.headerRows.forEach((headerRow: any) => {
        headerRow.id = uuidv4();
      });
    }
    if (modelInfo?.bodyRows) {
      modelInfo.bodyRows.forEach((bodyRow: any) => {
        bodyRow.id = uuidv4();
      });
    }
  }
  if (
    entryMethodID === "input-manually" &&
    apiType === "bedrock-claude" &&
    !hasAWSCredentials(customModelTestingOptions)
  )
    throw Error(
      _({
        id: "KtsNzw" /* "awsAccessKey", "awsSecretKey", "awsRegion" properties are required for Bedrock Claude mod... */,
      }),
    );
  const testOutcome = await runModelTest({
    modelInfo,
    messages: [
      {
        role: "user",
        content: 'Reply "1"',
      },
    ],
  });
  if (testOutcome && testOutcome.response?.content) return modelInfo;
  const endpoint = modelInfo.endpoint;
  if (testOutcome?.serverError?.code === "endpoint_not_allowed" && endpoint)
    throw Error(
      _({
        id: "68WwLM" /* Sorry, TypingMind AI Gateway does not support the endpoint "{endpointToCheck}" yet. Please... */,
        values: {
          endpointToCheck: endpoint,
        },
      }),
    );
  const canUseProxy = !!(
    modelInfo.useTypingMindProxy &&
    (modelInfo.expireTypingMindProxyAt === null || Date.now() < modelInfo.expireTypingMindProxyAt)
  );
  if (
    !runTestFromServer &&
    !canUseProxy &&
    navigator.onLine &&
    endpoint &&
    (await checkEndpointReachability(endpoint)).isCORSBlocked
  ) {
    setSelectedTabID("advanced");
    throw Object.assign(
      Error(
        _({
          id: "cefIJ3" /* The API request was blocked by CORS. The endpoint doesn't allow direct browser requests. E... */,
        }),
      ),
    );
  }
  throw Error(
    testOutcome?.error ||
      _({
        id: "Yyo7E4" /* Unable to use the API. Check console logs and network requests for more information. */,
      }),
  );
}
