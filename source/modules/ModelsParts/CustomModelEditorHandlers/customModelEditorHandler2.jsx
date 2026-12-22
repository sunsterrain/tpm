import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { checkEndpointReachability } from "../../providers/EndpointReachabilityCheck.jsx";
export async function customModelEditorHandler2({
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
}) {
  let value = options2;
  if (state19 === "import-json") {
    (value = ((json) => {
      if (!json || json.length < 1)
        throw Error(
          _({
            id: "bTU6b0",
          }),
        );
      let value7 = {};
      try {
        value7 = JSON.parse(json);
      } catch {
        throw Error(
          _({
            id: "DlNlmg",
          }),
        );
      }
      let filtered3 = [
          "title",
          value7?.apiType === "bedrock-claude" ? null : "endpoint",
          "modelID",
          "apiType",
          "contextLength",
          "pluginSupported",
          "visionSupported",
        ].filter(Boolean),
        items3 = ["key", "value"],
        items4 = ["key", "value", "type"];
      if (
        !filtered3.every((item) =>
          Object.prototype.hasOwnProperty.call(value7, item),
        )
      ) {
        let found = filtered3.find(
          (item) => !Object.prototype.hasOwnProperty.call(value7, item),
        );
        throw Error(
          _({
            id: "lRVSrT",
          }) + ` ${found}`,
        );
      }
      if (
        value7.headerRows &&
        value7.headerRows.length > 0 &&
        !value7.headerRows.every((headerRow) =>
          items3.every((item) => item in headerRow),
        )
      )
        throw Error(
          _({
            id: "ZHX2Nv",
          }),
        );
      if (
        value7.bodyRows &&
        value7.bodyRows.length > 0 &&
        !value7.bodyRows.every((bodyRow) =>
          items4.every((item) => item in bodyRow),
        )
      )
        throw Error(
          _({
            id: "OvyFOO",
          }),
        );
      if (value7.apiType === "bedrock-claude" && !callback5(value7))
        throw Error(
          _({
            id: "EsZXjW",
          }),
        );
      return value7;
    })(value5)).id = uuidv4();
    value.skipAPIKey = true;
    showPricingInput || delete value.pricePerMillionTokens;
    value?.headerRows &&
      value.headerRows.forEach((headerRow) => {
        headerRow.id = uuidv4();
      });
    value?.bodyRows &&
      value.bodyRows.forEach((bodyRow) => {
        bodyRow.id = uuidv4();
      });
  }
  if (
    state19 === "input-manually" &&
    state3 === "bedrock-claude" &&
    !callback5(options2)
  )
    throw Error(
      _({
        id: "KtsNzw",
      }),
    );
  let callback6Result = await callback6({
    modelInfo: value,
    messages: [
      {
        role: "user",
        content: 'Reply "1"',
      },
    ],
  });
  if (callback6Result && callback6Result.response?.content) return value;
  let endpoint = value.endpoint;
  if (callback6Result?.serverError?.code === "endpoint_not_allowed" && endpoint)
    throw Error(
      _({
        id: "68WwLM",
        values: {
          endpointToCheck: endpoint,
        },
      }),
    );
  let isMissing2 = !!(
    value.useTypingMindProxy &&
    (value.expireTypingMindProxyAt === null ||
      Date.now() < value.expireTypingMindProxyAt)
  );
  if (
    !runTestFromServer &&
    !isMissing2 &&
    navigator.onLine &&
    endpoint &&
    (await checkEndpointReachability(endpoint)).isCORSBlocked
  ) {
    setText2("advanced");
    throw Object.assign(
      Error(
        _({
          id: "cefIJ3",
        }),
      ),
    );
  }
  throw Error(
    callback6Result?.error ||
      _({
        id: "Yyo7E4",
      }),
  );
}
