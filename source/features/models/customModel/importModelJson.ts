import type { BodyRow, HeaderRow, Translate } from "../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { checkEndpointReachability } from "../../providers/checkEndpointReachability.ts";

export async function importModelJson({
  translate,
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
  translate: Translate;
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
      if (!json || json.length < 1) throw Error(translate("Please enter JSON content!"));
      let parsedJson: Record<string, any> = {};
      try {
        parsedJson = JSON.parse(json);
      } catch {
        throw Error(translate("Invalid JSON!"));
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
      if (!requiredKeys.every((item: any) => Object.hasOwn(parsedJson, item))) {
        const matchingModel = requiredKeys.find((item: any) => !Object.hasOwn(parsedJson, item));
        throw Error(translate("Missing required key:") + ` ${matchingModel}`);
      }
      if (
        parsedJson.headerRows &&
        parsedJson.headerRows.length > 0 &&
        !parsedJson.headerRows.every((headerRow: HeaderRow) =>
          headerKeys.every((headerKey) => headerKey in headerRow),
        )
      )
        throw Error(translate('Each item of "headerRows" must include all required keys!'));
      if (
        parsedJson.bodyRows &&
        parsedJson.bodyRows.length > 0 &&
        !parsedJson.bodyRows.every((bodyRow: BodyRow) =>
          bodyKeys.every((bodyKey) => bodyKey in bodyRow),
        )
      )
        throw Error(translate('Each item of "bodyRows" must include all required keys!'));
      if (parsedJson.apiType === "bedrock-claude" && !hasAWSCredentials(parsedJson))
        throw Error(
          translate(
            'For Bedrock Claude models, you must include "awsAccessKey", "awsSecretKey", "awsRegion" properties in the "headerRows"!',
          ),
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
      translate(
        '"awsAccessKey", "awsSecretKey", "awsRegion" properties are required for Bedrock Claude models!',
      ),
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
      translate(
        'Sorry, TypingMind AI Gateway does not support the endpoint "{endpointToCheck}" yet. Please contact support if you think we should add it.',
        {
          endpointToCheck: endpoint,
        },
      ),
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
    throw Error(
      translate(
        'The API request was blocked by CORS. The endpoint doesn\'t allow direct browser requests. Enable "Route requests via TypingMind Cloud" in the Advanced section to route requests through our server.',
      ),
    );
  }
  throw Error(
    testOutcome?.error ||
      translate(
        "Unable to use the API. Check console logs and network requests for more information.",
      ),
  );
}
