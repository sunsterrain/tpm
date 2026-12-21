import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ProhibitedAndGridIcons } from "../icons/ProhibitedAndGridIcons.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { RadialSpinnerIcon } from "../icons/RadialSpinnerIcon.jsx";
import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { renderModelApiOptions } from "./CustomModelEditorViews/ModelApiOptions.jsx";
import { renderCustomModelCapabilitiesAutoCheckCheckbox } from "./CustomModelEditorViews/CustomModelCapabilitiesAutoCheckCheckbox.jsx";
import { renderModelHeaders } from "./CustomModelEditorViews/ModelHeaders.jsx";
import {
  messageFWsBTs,
  SAMPLE_PDF_DATA_URL,
  mapOpenRouterModel,
  formLabelClasses,
  modelInputClasses,
} from "../Models.jsx";
import { HelpCircleOutlineIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { MagicWandIcon } from "../ChatStorage.jsx";
import { checkEndpointReachability } from "../providers/EndpointReachabilityCheck.jsx";
import { hasProviderTools } from "../providers/OpenAIChatCompletionsAdapter.jsx";
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "../providers/GeminiRequestAdapter.jsx";
import {
  parameterGroups,
  providerToolDefinitions,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import { ModelsOpenrouterSearchInputView } from "./ModelsOpenrouterSearchInputView.jsx";
import { Row2 } from "../components/layout/Row.jsx";
import { CustomModelDocsLink } from "../components/links/CustomModelDocsLink.jsx";
import { Stack3, Stack4, Stack5 } from "../components/layout/Stack.jsx";
import { RedText } from "../components/text/Text.jsx";
import { CustomModelIconRemoveButton } from "../components/buttons/CustomModelIconRemoveButton.jsx";
import { CustomModelJsonTextarea } from "../components/forms/CustomModelJsonTextarea.jsx";
export function CustomModelEditor({
  onClose,
  customModel,
  onAdd,
  onUpdate,
  error,
  loading,
  showIconInput,
  showDescriptionInput,
  showBrowserRequestMessage,
  runTestFromServer,
  showPricingInput,
  showClaudeBedrockOption = true,
  showProxyOptions = true,
  uploadIconAsPublic,
}) {
  let { i18n, _: _ } = useLingui(),
    callback = (value) =>
      _({
        id: "xTs9ek",
        values: {
          example: value,
        },
      }),
    items = [
      {
        id: "input-manually",
        title: _({
          id: "bGJCGb",
        }),
      },
      {
        id: "import-json",
        title: _({
          id: "v7TiAd",
        }),
      },
      {
        id: "import-openrouter",
        title: _({
          id: "t5rMyT",
        }),
      },
    ],
    items2 = [
      {
        id: "temperature",
        title: _({
          id: "oE-H8K",
        }),
        description: _({
          id: "XY7Qpk",
        }),
      },
      {
        id: "presencePenalty",
        title: _({
          id: "vfTpEm",
        }),
        description: _({
          id: "P8FHon",
        }),
      },
      {
        id: "frequencyPenalty",
        title: _({
          id: "G3pgNf",
        }),
        description: _({
          id: "mIXXUw",
        }),
      },
      {
        id: "topP",
        title: _({
          id: "rgdNYz",
        }),
        description: _({
          id: "Xw7wxh",
        }),
      },
      {
        id: "topK",
        title: _({
          id: "SycrMt",
        }),
        description: _({
          id: "hbmWOb",
        }),
      },
      {
        id: "maxTokens",
        title: _({
          id: "5AmFsu",
        }),
        description: _({
          id: "MgzakY",
        }),
      },
      {
        id: "safetySettings",
        title: _({
          id: "6DACOI",
        }),
        description: _({
          id: "gnm6DR",
        }),
      },
      {
        id: "promptCachingEnabled",
        title: _({
          id: "7x8YqS",
        }),
        description: _({
          id: "BJglc3",
        }),
      },
      {
        id: "reasoningEffort",
        title: _({
          id: "UTt_Ta",
        }),
        description: _({
          id: "HjGHsZ",
        }),
      },
    ],
    [locked, setLocked] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(customModel?.id || uuidv4()),
    [el, callback2] = React.useState(customModel?.title || ""),
    [value2, setValue2] = React.useState(customModel?.description || ""),
    [src, setSrc] = React.useState(customModel?.iconUrl || ""),
    [state2, setState2] = React.useState(customModel?.endpoint || ""),
    [value3, setValue3] = React.useState(customModel?.contextLength || 128e3),
    [value4, setValue4] = React.useState(customModel?.modelID || ""),
    [state3, setState3] = React.useState(customModel?.apiType || "openai"),
    [state4, setState4] = React.useState(customModel?.useProxy ?? false),
    [text, setText] = React.useState(""),
    filtered =
      customModel?.headerRows?.filter((value) => true === value.isAuthHeader) ||
      [],
    [state5, setState5] = React.useState(
      customModel?.headerRows?.filter((value) => true !== value.isAuthHeader) ||
        [],
    ),
    [state6, setState6] = React.useState(customModel?.bodyRows || []),
    [state7, setState7] = React.useState(
      0 === filtered.length
        ? "no-auth"
        : filtered.some(
              (item) =>
                "awsAccessKey" === item.key ||
                "awsSecretKey" === item.key ||
                "awsRegion" === item.key,
            )
          ? "aws-credentials"
          : "api-key-header",
    ),
    [state8, setState8] = React.useState(
      filtered.length > 0
        ? filtered
        : [
            {
              id: uuidv4(),
              key: "Authorization",
              value: "",
            },
          ],
    ),
    [state9, setState9] = React.useState(customModel?.pluginSupported ?? false),
    [state10, setState10] = React.useState(
      customModel?.visionSupported ?? false,
    ),
    [state11, setState11] = React.useState(customModel?.pdfSupported ?? false),
    [state12, setState12] = React.useState(
      customModel?.externalImageURLSupported ?? true,
    ),
    [state13, setState13] = React.useState(
      customModel?.systemMessageSupported ?? true,
    ),
    [state14, setState14] = React.useState(
      customModel?.streamOutputSupported ?? true,
    ),
    [state15, setState15] = React.useState(
      customModel?.thinkingSupported ?? false,
    ),
    [state16, setState16] = React.useState(
      customModel?.promptCachingSupported ?? false,
    ),
    [state17, setState17] = React.useState(customModel?.providerTools || []),
    [enabled, setEnabled] = React.useState(
      customModel?.useTypingMindProxy ?? false,
    ),
    [state18, setState18] = React.useState(
      customModel?.expireTypingMindProxyAt
        ? Math.max(
            0,
            Math.round(
              (customModel.expireTypingMindProxyAt - Date.now()) / 36e5,
            ),
          )
        : null,
    ),
    [state19, setState19] = React.useState(items[0].id),
    [value5, setValue5] = React.useState(""),
    [value6, setValue6] = React.useState(""),
    [models, setModels] = React.useState([]),
    [selectedOrModels, setSelectedOrModels] = React.useState([]),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [record, setRecord] = React.useState({
      prompt: customModel?.pricePerMillionTokens?.prompt?.toString() || "",
      completion:
        customModel?.pricePerMillionTokens?.completion?.toString() || "",
      cache_creation:
        customModel?.pricePerMillionTokens?.cache_creation?.toString() || "",
      cache_read:
        customModel?.pricePerMillionTokens?.cache_read?.toString() || "",
    }),
    callback3 = (value) => parameterGroups[value] || parameterGroups.global,
    enabled22 = !customModel || (customModel?.capabilitiesAutoCheck ?? false),
    [enabled2, setEnabled2] = React.useState(enabled22),
    [state20, setState20] = React.useState(
      customModel?.supportedParameters || callback3(state3) || [],
    ),
    [text2, setText2] = React.useState("authentication"),
    [record2, setRecord2] = React.useState({
      status: "idle",
      result: null,
    }),
    divRef = React.useRef(null),
    isMissing = !!customModel,
    filtered2 = [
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
    ].filter(Boolean),
    callback4 = (value) =>
      "" === value.trim() || Number.isNaN(Number(value)) ? null : Number(value),
    options2 = {
      title: el,
      description: value2,
      iconUrl: src,
      endpoint: state2,
      id: state,
      modelID: value4,
      apiType: state3,
      contextLength: value3,
      headerRows:
        "no-auth" === state7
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
    void 0 !== error && setText(error);
  }, [error]);
  React.useEffect(() => {
    "input-manually" === state19 && enabled2
      ? setRecord2((previousRecord2) => ({
          status:
            "completed" === previousRecord2.status ||
            "failed" === previousRecord2.status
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
      ),
    callback6 = async ({ modelInfo, messages, options = {} }) => {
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
    },
    callback7 = async (value) => {
      let callback8 = async ({ modelInfo, messages, options = {} }) => {
          try {
            let status,
              callback6Result = await callback6({
                modelInfo,
                messages,
                options,
              });
            if (
              callback6Result?.status &&
              ((status = callback6Result.status),
              [401, 403, 429].includes(status) || status >= 500)
            )
              return void console.warn(
                "Capability probe failed",
                callback6Result,
              );
            return !!(
              callback6Result &&
              callback6Result.response &&
              !callback6Result.error
            );
          } catch (error2) {
            console.warn("Capability probe failed", error2);
            return;
          }
        },
        items3 = callback3(value.apiType),
        callback8Result = items3.includes("promptCachingEnabled")
          ? callback8({
              modelInfo: {
                ...value,
                promptCachingSupported: true,
                supportedParameters: ["promptCachingEnabled"],
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                promptCachingEnabled: true,
              },
            })
          : Promise.resolve(false),
        items4 = [
          [
            "systemMessageSupported",
            callback8({
              modelInfo: {
                ...value,
                systemMessageSupported: true,
              },
              messages: [
                {
                  role: "system",
                  content: "Always reply with ok.",
                },
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
            }),
          ],
          [
            "streamOutputSupported",
            callback8({
              modelInfo: {
                ...value,
                streamOutputSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                stream: true,
              },
            }),
          ],
          [
            "pluginSupported",
            callback8({
              modelInfo: {
                ...value,
                pluginSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                functions: [
                  {
                    name: "test_capability",
                    description: "A no-op test function.",
                    parameters: {
                      type: "object",
                      properties: {
                        arg1: {
                          type: "string",
                          description:
                            "The first argument of the test function.",
                        },
                      },
                    },
                  },
                ],
              },
            }),
          ],
          [
            "visionSupported",
            callback8({
              modelInfo: {
                ...value,
                visionSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: [
                    {
                      type: "text",
                      text: "ok",
                    },
                    {
                      type: "image_url",
                      image_url: {
                        url: "data:image/png;base64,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",
                      },
                    },
                  ],
                },
              ],
            }),
          ],
          [
            "pdfSupported",
            callback8({
              modelInfo: {
                ...value,
                pdfSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: [
                    {
                      type: "text",
                      text: "ok",
                    },
                    {
                      type: "tm_blob_file",
                      metadata: {
                        fileFormat: "pdf",
                        name: "capability-test.pdf",
                        size: SAMPLE_PDF_DATA_URL.length,
                        numPages: 1,
                        base64: SAMPLE_PDF_DATA_URL,
                      },
                    },
                  ],
                },
              ],
            }),
          ],
          [
            "externalImageURLSupported",
            callback8({
              modelInfo: {
                ...value,
                visionSupported: true,
                externalImageURLSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: [
                    {
                      type: "text",
                      text: "ok",
                    },
                    {
                      type: "image_url",
                      image_url: {
                        url: "https://www.typingmind.com/favicon-32x32.png",
                      },
                    },
                  ],
                },
              ],
            }),
          ],
          [
            "thinkingSupported",
            callback8({
              modelInfo: {
                ...value,
                thinkingSupported: true,
                supportedParameters: ["reasoningEffort", "maxTokens"],
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                reasoningEffort: "high",
                maxTokens: 2048,
              },
            }),
          ],
          ["promptCachingSupported", callback8Result],
        ],
        value7 = Object.fromEntries(
          await Promise.all(
            items4.map(async ([value8, promise]) => [value8, await promise]),
          ),
        ),
        hasProviderToolsResult = hasProviderTools(value.apiType),
        record3 = Object.fromEntries(
          providerToolDefinitions.map((providerToolDefinition) => [
            providerToolDefinition.id,
            !!hasProviderToolsResult &&
              void 0 === value7.pluginSupported &&
              void 0,
          ]),
        );
      if (value7.pluginSupported && hasProviderToolsResult)
        for (let [value8, value9] of await Promise.all(
          providerToolDefinitions.map(async (providerToolDefinition) => [
            providerToolDefinition.id,
            await callback8({
              modelInfo: {
                ...value,
                pluginSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                providerTools: [providerToolDefinition.id],
              },
            }),
          ]),
        ))
          record3[value8] = value9;
      let mapped = Object.entries(record3)
          .filter(([, value8]) => value8)
          .map(([value8]) => value8),
        items5 = [],
        value10 = Object.fromEntries(items3.map((item) => [item, false]));
      if (items3.includes("contextLimit")) {
        items5.push("contextLimit");
        value10.contextLimit = true;
      }
      value7.promptCachingSupported &&
        items3.includes("promptCachingEnabled") &&
        items5.push("promptCachingEnabled");
      items3.includes("promptCachingEnabled") &&
        (value10.promptCachingEnabled = value7.promptCachingSupported);
      value7.thinkingSupported &&
        items3.includes("reasoningEffort") &&
        items5.push("reasoningEffort");
      items3.includes("reasoningEffort") &&
        (value10.reasoningEffort = value7.thinkingSupported);
      let options3 = {
        temperature: 0.5,
        presencePenalty: 0.5,
        frequencyPenalty: 0.5,
        topP: 0.5,
        topK: 5,
        maxTokens: 2048,
        safetySettings: {
          HARM_CATEGORY_HARASSMENT: "BLOCK_MEDIUM_AND_ABOVE",
        },
      };
      for (let [value8, value9] of await Promise.all(
        items3
          .filter(
            (item) =>
              ![
                "contextLimit",
                "promptCachingEnabled",
                "reasoningEffort",
              ].includes(item) && options3[item],
          )
          .map(async (item) => [
            item,
            await callback8({
              modelInfo: {
                ...value,
                supportedParameters: [item],
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                [item]: options3[item],
              },
            }),
          ]),
      )) {
        value10[value8] = value9;
        value9 && items5.push(value8);
      }
      setRecord2({
        status: "completed",
        result: {
          features: {
            systemMessageSupported: value7.systemMessageSupported,
            streamOutputSupported: value7.streamOutputSupported,
            pluginSupported: value7.pluginSupported,
            visionSupported: value7.visionSupported,
            pdfSupported: value7.pdfSupported,
            externalImageURLSupported: value7.externalImageURLSupported,
            thinkingSupported: value7.thinkingSupported,
            promptCachingSupported: value7.promptCachingSupported,
          },
          providerTools: record3,
          supportedParameters: value10,
        },
      });
      return {
        ...value7,
        providerTools: mapped,
        providerToolResults: record3,
        supportedParameters: items5,
        supportedParameterResults: value10,
      };
    },
    callback9 = async () => {
      let value = options2;
      if ("import-json" === state19) {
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
          if ("bedrock-claude" === value7.apiType && !callback5(value7))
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
        "input-manually" === state19 &&
        "bedrock-claude" === state3 &&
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
      if (
        callback6Result?.serverError?.code === "endpoint_not_allowed" &&
        endpoint
      )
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
        (null === value.expireTypingMindProxyAt ||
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
    },
    callback10 = async (value) => {
      if ("import-json" === state19) {
        await onAdd([
          {
            ...value,
            createdAt: new Date(),
          },
        ]);
        onClose?.();
      } else if (
        ("bedrock-claude" === value.apiType ? callback5(value) : state2) &&
        el &&
        value4 &&
        state3
      ) {
        isMissing
          ? await onUpdate(value)
          : await onAdd([
              {
                ...value,
                id: uuidv4(),
                createdAt: new Date(),
              },
            ]);
        setState("");
        callback2("");
        setValue2("");
        setSrc("");
        setState2("");
        setValue4("");
        setState3("openai");
        setState20(callback3("openai"));
        setValue3(128e3);
        setState4(false);
        setState5([]);
        setState6([]);
        setState12(true);
        setRecord({
          prompt: "",
          completion: "",
          cache_creation: "",
          cache_read: "",
        });
        setEnabled2(enabled22);
        setEnabled(false);
        setState18(null);
        onClose?.();
      } else
        setText(
          _({
            id: "wwrAsK",
          }),
        );
    },
    callback11 = async () => {
      setLocked(true);
      setText("");
      try {
        let value = await callback9();
        await callback10(value);
      } catch (error2) {
        console.error(error2);
        setText(error2.message || i18n._(messageFWsBTs));
      } finally {
        setLocked(false);
      }
    },
    callback12 = async () => {
      setLocked(true);
      setText("");
      setText2("capabilities");
      requestAnimationFrame(() => {
        divRef.current?.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
      });
      setRecord2({
        status: "testing",
        result: null,
      });
      try {
        var callback7Result;
        let value = await callback9();
        callback7Result = await callback7(value);
        setState13(!!callback7Result.systemMessageSupported);
        setState14(!!callback7Result.streamOutputSupported);
        setState9(!!callback7Result.pluginSupported);
        setState10(!!callback7Result.visionSupported);
        setState11(!!callback7Result.pdfSupported);
        setState12(!!callback7Result.externalImageURLSupported);
        setState15(!!callback7Result.thinkingSupported);
        setState16(!!callback7Result.promptCachingSupported);
        setState17(callback7Result.providerTools || []);
        setState20(callback7Result.supportedParameters || []);
      } catch (error2) {
        console.error(error2);
        setRecord2({
          status: "failed",
          result: null,
        });
        setText(error2.message || i18n._(messageFWsBTs));
      } finally {
        setLocked(false);
      }
    },
    callback13 = async () => {
      setLocked(true);
      setText("");
      try {
        await callback10(options2);
      } catch (error2) {
        console.error(error2);
        setText(error2.message || i18n._(messageFWsBTs));
      } finally {
        setLocked(false);
      }
    },
    callback14 = async () => {
      "input-manually" === state19 && enabled2
        ? "completed" === record2.status
          ? await callback13()
          : await callback12()
        : await callback11();
    },
    handleClick = async () => {
      setIsDisabled(true);
      setText("");
      try {
        let response = await fetch("https://openrouter.ai/api/v1/models/user", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${value6}`,
            "Content-Type": "application/json",
          },
        });
        if (401 === response.status || 403 === response.status)
          return void setText(
            _({
              id: "zEycHG",
            }),
          );
        if (response.status >= 400) {
          let data = await response.json();
          setText(data.userMessage || i18n._(messageFWsBTs));
          return;
        }
        if (!response.ok) return void setText(i18n._(messageFWsBTs));
        let mapped = ((await response.json()).data || []).map(
          mapOpenRouterModel,
        );
        setModels(mapped);
        setSelectedOrModels([]);
      } catch (error2) {
        setText(i18n._(messageFWsBTs));
        console.error("or test failed", error2);
      } finally {
        setIsDisabled(false);
      }
    },
    handleClick2 = async () => {
      setFlag2(true);
      setText("");
      try {
        await onAdd(
          selectedOrModels.map((selectedOrModel) => ({
            ...selectedOrModel,
            id: uuidv4(),
            bodyRows: selectedOrModel.bodyRows?.map((value) => ({
              ...value,
              id: uuidv4(),
            })),
            headerRows: [
              {
                id: uuidv4(),
                key: "Authorization",
                value: `Bearer ${value6}`,
                isAuthHeader: true,
              },
              {
                id: uuidv4(),
                key: "X-Title",
                value: "TypingMind.com",
              },
              {
                id: uuidv4(),
                key: "HTTP-Referer",
                value: "https://www.typingmind.com",
              },
            ],
            skipAPIKey: true,
            pricePerMillionTokens: showPricingInput
              ? selectedOrModel.pricePerMillionTokens
              : void 0,
            createdAt: new Date(),
          })),
        );
        onClose?.();
      } catch (error2) {
        console.error(error2);
        setText(error2.message || i18n._(messageFWsBTs));
      } finally {
        setFlag2(false);
      }
    },
    callback15 = ({ id: id, label: label2 }) => (
      <div>
        <label className={formLabelClasses}>{label2}</label>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
            <span className="text-gray-500">$</span>
          </div>
          <input
            data-element-id="custom-model-pricing-input"
            data-element-key={id}
            type="text"
            placeholder="0.00"
            className={joinClassNames(
              modelInputClasses,
              "!ps-7 !pe-[112px] min-w-[80px]",
            )}
            autoComplete="off"
            value={record[id]}
            onChange={(event) =>
              setRecord((previousRecord) => ({
                ...previousRecord,
                [id]: event.target.value,
              }))
            }
            disabled={locked}
          />
          <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3">
            <span className="text-gray-500 text-xs">
              <Trans id="Ks7fJG" />
            </span>
          </div>
        </div>
      </div>
    ),
    Component = ({
      key,
      enabled: enabled3,
      setEnabled: setEnabled3,
      label: label2,
      description,
      checkValue,
    }) => {
      if (!enabled2)
        return (
          <LabeledToggleSwitch
            data-element-id="custom-model-capability-checkbox"
            data-element-key={key}
            enabled={enabled3}
            setEnabled={setEnabled3}
            locked={locked}
            label={label2}
            description={description}
            key={key}
          />
        );
      let text3 =
          "completed" === record2.status
            ? void 0 === checkValue
              ? "failed"
              : checkValue
                ? "supported"
                : "unsupported"
            : record2.status,
        value = {
          idle: {
            className: "text-slate-400 dark:text-slate-500",
            tooltip: _({
              id: "-1sr39",
            }),
            icon: <MagicWandIcon width={18} height={18} />,
          },
          testing: {
            className: "text-blue-600 dark:text-blue-400",
            tooltip: _({
              id: "iKvAeG",
            }),
            icon: <RadialSpinnerIcon width={18} height={18} />,
          },
          supported: {
            className: "text-green-600 dark:text-green-400",
            tooltip: _({
              id: "AYbtd_",
            }),
            icon: <SidebarIconButton width={18} height={18} />,
          },
          unsupported: {
            className: "text-red-600 dark:text-red-400",
            tooltip: _({
              id: "7aaD1O",
            }),
            icon: <ProhibitedAndGridIcons width={18} height={18} />,
          },
          failed: {
            className: "text-orange-600 dark:text-orange-400",
            tooltip: _({
              id: "-Bjgte",
            }),
            icon: <WarningTriangleIcon width={18} height={18} />,
          },
        }[text3];
      return (
        <div className="flex items-center justify-start" key={key}>
          <div className="inline-flex items-center justify-start flex-shrink-0 w-full">
            <span
              className={joinClassNames(
                "inline-flex shrink-0 h-6 w-11 items-center justify-center",
                value.className,
              )}
              data-tooltip-id="global"
              data-tooltip-content={value.tooltip}
              data-tooltip-place="top"
            >
              {value.icon}
            </span>
            <div className="w-full">
              <div className="ms-2">{label2}</div>
              {description ? (
                <div className="ms-2 text-gray-500 text-xs w-full">
                  {description}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      );
    };
  return (
    <div className="relative">
      <div className="mb-3 pb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-200 dark:border-white/20">
        <Row2>
          <h1 className="text-xl font-bold tracking-tight">
            {isMissing ? <Trans id="9GiKKG" /> : <Trans id="d2W4ef" />}
          </h1>
          <CustomModelDocsLink
            href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
            target="_blank"
            rel="noopener"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "gxcccc",
            })}
            aria-label={_({
              id: "gxcccc",
            })}
          >
            <ExternalLinkIcon width={18} height={18} />
          </CustomModelDocsLink>
        </Row2>
        {isMissing ? null : (
          <div className="flex gap-1 antialiased flex-shrink-0 justify-start max-w-full overflow-x-auto">
            <div className="inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
              {items.map((item) => (
                <button
                  data-element-id="custom-model-input-method-tab"
                  data-element-key={item.id}
                  type="button"
                  onClick={() => {
                    setState19(item.id);
                    setText2("authentication");
                    callback2("");
                    setValue2("");
                    setSrc("");
                    setState2("");
                    setValue4("");
                    setState3("openai");
                    setState20(callback3("openai"));
                    setValue3(128e3);
                    setState4(false);
                    setState5([]);
                    setState6([]);
                    setState12(true);
                    setText("");
                    setValue5("");
                    setRecord({
                      prompt: "",
                      completion: "",
                      cache_creation: "",
                      cache_read: "",
                    });
                    setEnabled2(enabled22);
                    setEnabled(false);
                    setState18(null);
                    setState7("no-auth");
                    setState8([
                      {
                        id: uuidv4(),
                        key: "Authorization",
                        value: "",
                      },
                    ]);
                    setValue6("");
                    setModels([]);
                    setSelectedOrModels([]);
                    setRecord2({
                      status: "idle",
                      result: null,
                    });
                  }}
                  disabled={locked || isDisabled || flag2}
                  className={joinClassNames(
                    "px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap",
                    state19 === item.id
                      ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50",
                  )}
                  key={item.id}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="pt-2">
        {"input-manually" === state19 ? (
          <form
            data-element-id="custom-model-manual-form"
            id="manual-form"
            onSubmit={(event) => {
              event.preventDefault();
              callback14();
            }}
          >
            <Stack3>
              <div className="grid grid-cols-[1fr_auto] gap-3 items-end">
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="6YtxFj" /> <RedText>*</RedText>
                  </label>
                  <input
                    data-element-id="custom-model-name-input"
                    type="text"
                    placeholder={callback("Kimi 2.5")}
                    className={modelInputClasses}
                    value={el}
                    onChange={(event) => callback2(event.target.value)}
                    disabled={locked}
                    required={true}
                  />
                </div>
                {showIconInput ? (
                  <Row2>
                    {src ? (
                      <img
                        src={src}
                        alt={""}
                        className="w-11 h-11 rounded-xl object-cover border border-slate-900/20 dark:border-white/20"
                      />
                    ) : (
                      <div className="w-11 h-11 flex items-center justify-center text-xs text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 rounded-xl border-dashed">
                        <Trans id="wwu18a" />
                      </div>
                    )}
                    <ImageUploader
                      onLoadingStateChanged={setFlag}
                      onUploaded={(event) => setSrc(event)}
                      disabled={locked}
                      isPublic={uploadIconAsPublic}
                    />
                    {src ? (
                      <CustomModelIconRemoveButton
                        type="button"
                        onClick={() => setSrc("")}
                        disabled={locked || flag}
                      >
                        <Trans id="t_YqKh" />
                      </CustomModelIconRemoveButton>
                    ) : null}
                  </Row2>
                ) : null}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="IzB3v0" /> <RedText>*</RedText>
                  </label>
                  <input
                    data-element-id="custom-model-id-input"
                    dir="ltr"
                    type="text"
                    placeholder={callback("kimi-2.5")}
                    className={modelInputClasses}
                    autoComplete="off"
                    value={value4}
                    onChange={(event) => setValue4(event.target.value)}
                    disabled={locked}
                    required={true}
                  />
                </div>
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="wmnTZp" /> <RedText>*</RedText>
                  </label>
                  <input
                    data-element-id="custom-model-context-length-input"
                    type="text"
                    placeholder={callback("128000")}
                    className={modelInputClasses}
                    autoComplete="off"
                    value={value3}
                    onChange={(event) =>
                      setValue3(Number(event.target.value) || 0)
                    }
                    disabled={locked}
                    required={true}
                  />
                </div>
              </div>
              {showDescriptionInput ? (
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="Nu4oKW" />{" "}
                  </label>
                  <input
                    data-element-id="custom-model-description-input"
                    type="text"
                    placeholder={_({
                      id: "H9-kKC",
                    })}
                    className={modelInputClasses}
                    value={value2}
                    onChange={(event) => setValue2(event.target.value)}
                    disabled={locked}
                  />
                </div>
              ) : null}
            </Stack3>
            <div className="mt-4 border-b border-slate-200 dark:border-white/20">
              <TabBar
                data-element-id="custom-model-section-tab-list"
                tabList={filtered2}
                selectedTab={filtered2.find((item) => item.id === text2)}
                setSelectedTab={(value) => setText2(value.id)}
                disabled={locked}
                className="border-none -mb-0.5"
              />
            </div>
            <div className="pt-4">
              {"authentication" === text2 ? (
                renderModelApiOptions({
                  eg: state3,
                  eM: setState7,
                  eI: setState8,
                  ef: setState3,
                  tc: setState20,
                  ti: callback3,
                  locked,
                  showClaudeBedrockOption,
                  G: callback,
                  ec: state2,
                  ep: setState2,
                  eC: state7,
                  Z: _,
                  eO: state8,
                })
              ) : "capabilities" === text2 ? (
                renderCustomModelCapabilitiesAutoCheckCheckbox({
                  enabled2,
                  setEnabled2,
                  locked,
                  Z: _,
                  tD: Component,
                  eR: state13,
                  ez: setState13,
                  tu: record2,
                  eB: state14,
                  eW: setState14,
                  eT: state9,
                  eD: setState9,
                  eP: state10,
                  eE: setState10,
                  eL: state11,
                  eU: setState11,
                  eK: state12,
                  e_: setState12,
                  eY: state15,
                  eF: setState15,
                  eH: state16,
                  eV: setState16,
                  eJ: state17,
                  eZ: setState17,
                  Q: items2,
                  ti: callback3,
                  eg: state3,
                  to: state20,
                  tc: setState20,
                })
              ) : "pricing" === text2 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 gap-x-3">
                  {callback15({
                    id: "prompt",
                    label: _({
                      id: "jEYe4x",
                    }),
                  })}
                  {callback15({
                    id: "completion",
                    label: _({
                      id: "EgVu-4",
                    }),
                  })}
                  {callback15({
                    id: "cache_creation",
                    label: _({
                      id: "l6s3wA",
                    }),
                  })}
                  {callback15({
                    id: "cache_read",
                    label: _({
                      id: "YCXpaX",
                    }),
                  })}
                </div>
              ) : "advanced" === text2 ? (
                renderModelHeaders({
                  ek: state5,
                  Z: _,
                  locked,
                  eN: setState5,
                  eS: state6,
                  eA: setState6,
                  showProxyOptions,
                  enabled,
                  setEnabled,
                  eQ: state18,
                  eX: setState18,
                })
              ) : (
                void 0
              )}
            </div>
          </form>
        ) : null}
        {"import-json" === state19 ? (
          <form
            data-element-id="custom-model-import-json-form"
            id="manual-form"
            onSubmit={(event) => {
              event.preventDefault();
              callback11();
            }}
          >
            <Stack4>
              <CustomModelJsonTextarea
                dir="ltr"
                value={value5}
                onChange={(event) => setValue5(event.target.value)}
                name="json-file"
                id="json-file"
                placeholder={_({
                  id: "rcutoA",
                })}
                rows={14}
              />
            </Stack4>
          </form>
        ) : null}
        {"import-openrouter" === state19 ? (
          <Stack5>
            <div>
              <label className={formLabelClasses}>
                <Trans id="gIGMO1" /> <RedText>*</RedText>
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  dir="ltr"
                  data-element-id="custom-model-openrouter-api-key-input"
                  type="password"
                  disabled={isDisabled}
                  value={value6}
                  onChange={(event) => setValue6(event.target.value)}
                  placeholder={_({
                    id: "hITuUq",
                  })}
                  className={modelInputClasses}
                  onKeyDown={(event) => {
                    if ("Enter" === event.key && value6) {
                      event.preventDefault();
                      handleClick();
                    }
                  }}
                />
                <ThemedButton
                  data-element-id="custom-model-openrouter-load-button"
                  onClick={handleClick}
                  disabled={isDisabled || !value6}
                  className="!h-11 flex-shrink-0"
                >
                  {isDisabled ? <LoadingSpinner /> : null}
                  <span>
                    <Trans id="q9j23-" />
                  </span>
                </ThemedButton>
              </div>
              <div className="mt-2 flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                <HelpCircleOutlineIcon className="h-3.5 w-3.5 mt-[1px] flex-shrink-0" />
                <p>
                  <Trans id="FfhpVw" />
                </p>
              </div>
            </div>
            {models.length ? (
              <ModelsOpenrouterSearchInputView
                models={models}
                selectedOrModels={selectedOrModels}
                setSelectedOrModels={setSelectedOrModels}
              />
            ) : null}
          </Stack5>
        ) : null}
      </div>
      {showBrowserRequestMessage ? (
        <p className="mt-3 text-sm text-blue-700 dark:text-blue-300">
          <Trans id="lY4_S_" />
        </p>
      ) : null}
      <div
        ref={divRef}
        className="sticky bottom-0 z-10 flex flex-col gap-3 flex-wrap -mx-1 mt-4 px-1 pt-4 pb-1 border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-zinc-900"
      >
        {text ? (
          <p className="text-sm text-red-600 dark:text-red-400">{text}</p>
        ) : null}
        <div className="flex items-center self-end gap-2">
          <ThemedButton
            data-element-id="custom-model-cancel-button"
            theme="transparent"
            onClick={onClose}
            disabled={locked || loading}
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
          {"import-openrouter" === state19 ? (
            <ThemedButton
              data-element-id="custom-model-openrouter-import-button"
              onClick={handleClick2}
              disabled={flag2 || loading || 0 === selectedOrModels.length}
            >
              {flag2 || loading ? <LoadingSpinner /> : null}
              <span>
                <Trans
                  id="zB_DkZ"
                  values={{
                    0: selectedOrModels.length,
                  }}
                />
              </span>
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="custom-model-save-button"
              type="submit"
              form="manual-form"
              disabled={locked || loading || flag}
            >
              {locked || loading || flag ? <LoadingSpinner /> : null}
              <span>
                {"input-manually" === state19 &&
                enabled2 &&
                "completed" === record2.status ? (
                  <Trans id="NH0rQn" />
                ) : (
                  <Trans id="S7g7Xb" />
                )}
              </span>
            </ThemedButton>
          )}
        </div>
      </div>
    </div>
  );
}
