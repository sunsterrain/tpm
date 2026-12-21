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
  O,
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
  let { i18n, _: Z } = useLingui(),
    G = (e) =>
      Z({
        id: "xTs9ek",
        values: {
          example: e,
        },
      }),
    q = [
      {
        id: "input-manually",
        title: Z({
          id: "bGJCGb",
        }),
      },
      {
        id: "import-json",
        title: Z({
          id: "v7TiAd",
        }),
      },
      {
        id: "import-openrouter",
        title: Z({
          id: "t5rMyT",
        }),
      },
    ],
    Q = [
      {
        id: "temperature",
        title: Z({
          id: "oE-H8K",
        }),
        description: Z({
          id: "XY7Qpk",
        }),
      },
      {
        id: "presencePenalty",
        title: Z({
          id: "vfTpEm",
        }),
        description: Z({
          id: "P8FHon",
        }),
      },
      {
        id: "frequencyPenalty",
        title: Z({
          id: "G3pgNf",
        }),
        description: Z({
          id: "mIXXUw",
        }),
      },
      {
        id: "topP",
        title: Z({
          id: "rgdNYz",
        }),
        description: Z({
          id: "Xw7wxh",
        }),
      },
      {
        id: "topK",
        title: Z({
          id: "SycrMt",
        }),
        description: Z({
          id: "hbmWOb",
        }),
      },
      {
        id: "maxTokens",
        title: Z({
          id: "5AmFsu",
        }),
        description: Z({
          id: "MgzakY",
        }),
      },
      {
        id: "safetySettings",
        title: Z({
          id: "6DACOI",
        }),
        description: Z({
          id: "gnm6DR",
        }),
      },
      {
        id: "promptCachingEnabled",
        title: Z({
          id: "7x8YqS",
        }),
        description: Z({
          id: "BJglc3",
        }),
      },
      {
        id: "reasoningEffort",
        title: Z({
          id: "UTt_Ta",
        }),
        description: Z({
          id: "HjGHsZ",
        }),
      },
    ],
    [locked, setLocked] = React.useState(false),
    [ee, et] = React.useState(false),
    [es, ea] = React.useState(customModel?.id || uuidv4()),
    [el, ei] = React.useState(customModel?.title || ""),
    [ed, er] = React.useState(customModel?.description || ""),
    [en, eo] = React.useState(customModel?.iconUrl || ""),
    [ec, ep] = React.useState(customModel?.endpoint || ""),
    [em, eu] = React.useState(customModel?.contextLength || 128e3),
    [ex, eh] = React.useState(customModel?.modelID || ""),
    [eg, ef] = React.useState(customModel?.apiType || "openai"),
    [ej, eb] = React.useState(customModel?.useProxy ?? false),
    [ev, ey] = React.useState(""),
    ew = customModel?.headerRows?.filter((e) => true === e.isAuthHeader) || [],
    [ek, eN] = React.useState(
      customModel?.headerRows?.filter((e) => true !== e.isAuthHeader) || [],
    ),
    [eS, eA] = React.useState(customModel?.bodyRows || []),
    [eC, eM] = React.useState(
      0 === ew.length
        ? "no-auth"
        : ew.some(
              (e) =>
                "awsAccessKey" === e.key ||
                "awsSecretKey" === e.key ||
                "awsRegion" === e.key,
            )
          ? "aws-credentials"
          : "api-key-header",
    ),
    [eO, eI] = React.useState(
      ew.length > 0
        ? ew
        : [
            {
              id: uuidv4(),
              key: "Authorization",
              value: "",
            },
          ],
    ),
    [eT, eD] = React.useState(customModel?.pluginSupported ?? false),
    [eP, eE] = React.useState(customModel?.visionSupported ?? false),
    [eL, eU] = React.useState(customModel?.pdfSupported ?? false),
    [eK, e_] = React.useState(customModel?.externalImageURLSupported ?? true),
    [eR, ez] = React.useState(customModel?.systemMessageSupported ?? true),
    [eB, eW] = React.useState(customModel?.streamOutputSupported ?? true),
    [eY, eF] = React.useState(customModel?.thinkingSupported ?? false),
    [eH, eV] = React.useState(customModel?.promptCachingSupported ?? false),
    [eJ, eZ] = React.useState(customModel?.providerTools || []),
    [enabled, setEnabled] = React.useState(
      customModel?.useTypingMindProxy ?? false,
    ),
    [eQ, eX] = React.useState(
      customModel?.expireTypingMindProxyAt
        ? Math.max(
            0,
            Math.round(
              (customModel.expireTypingMindProxyAt - Date.now()) / 36e5,
            ),
          )
        : null,
    ),
    [e$, e0] = React.useState(q[0].id),
    [e1, e2] = React.useState(""),
    [e5, e4] = React.useState(""),
    [models, setModels] = React.useState([]),
    [selectedOrModels, setSelectedOrModels] = React.useState([]),
    [e8, te] = React.useState(false),
    [tt, ts] = React.useState(false),
    [ta, tl] = React.useState({
      prompt: customModel?.pricePerMillionTokens?.prompt?.toString() || "",
      completion:
        customModel?.pricePerMillionTokens?.completion?.toString() || "",
      cache_creation:
        customModel?.pricePerMillionTokens?.cache_creation?.toString() || "",
      cache_read:
        customModel?.pricePerMillionTokens?.cache_read?.toString() || "",
    }),
    ti = (e) => parameterGroups[e] || parameterGroups.global,
    td = !customModel || (customModel?.capabilitiesAutoCheck ?? false),
    [enabled2, setEnabled2] = React.useState(td),
    [to, tc] = React.useState(customModel?.supportedParameters || ti(eg) || []),
    [tp, tm] = React.useState("authentication"),
    [tu, tx] = React.useState({
      status: "idle",
      result: null,
    }),
    divRef = React.useRef(null),
    tg = !!customModel,
    tf = [
      {
        id: "authentication",
        label: Z({
          id: "P8fBlG",
        }),
      },
      showPricingInput
        ? {
            id: "pricing",
            label: Z({
              id: "aHCEmh",
            }),
          }
        : null,
      {
        id: "capabilities",
        label: Z({
          id: "Qx7DM7",
        }),
      },
      {
        id: "advanced",
        label: Z({
          id: "_XDceL",
        }),
      },
    ].filter(Boolean),
    tj = (e) => ("" === e.trim() || Number.isNaN(Number(e)) ? null : Number(e)),
    tb = {
      title: el,
      description: ed,
      iconUrl: en,
      endpoint: ec,
      id: es,
      modelID: ex,
      apiType: eg,
      contextLength: em,
      headerRows:
        "no-auth" === eC
          ? ek
          : [
              ...eO
                .filter((e) => e.key && e.value)
                .map((e) => ({
                  ...e,
                  isAuthHeader: true,
                })),
              ...ek,
            ],
      bodyRows: eS,
      skipAPIKey: true,
      pluginSupported: eT,
      visionSupported: eP,
      pdfSupported: eL,
      externalImageURLSupported: eK,
      systemMessageSupported: eR,
      streamOutputSupported: eB,
      thinkingSupported: eY,
      promptCachingSupported: eH,
      providerTools: eJ,
      supportedParameters: to,
      capabilitiesAutoCheck: enabled2,
      ...(showPricingInput
        ? {
            pricePerMillionTokens: {
              prompt: tj(ta.prompt),
              completion: tj(ta.completion),
              cache_creation: tj(ta.cache_creation),
              cache_read: tj(ta.cache_read),
            },
          }
        : {}),
      ...(showProxyOptions
        ? {
            useTypingMindProxy: enabled,
            expireTypingMindProxyAt:
              enabled && eQ ? Date.now() + 60 * eQ * 6e4 : null,
          }
        : {}),
    };
  React.useEffect(() => {
    void 0 !== error && ey(error);
  }, [error]);
  React.useEffect(() => {
    "input-manually" === e$ && enabled2
      ? tx((e) => ({
          status:
            "completed" === e.status || "failed" === e.status
              ? "idle"
              : e.status,
          result: null,
        }))
      : tx({
          status: "idle",
          result: null,
        });
  }, [e$, enabled2, ec, ex, eg, em, eC, eO, ek, eS, enabled, eQ]);
  let tv = (e) =>
      !!(
        e.headerRows?.length &&
        ["awsAccessKey", "awsSecretKey", "awsRegion"].every((t) =>
          e.headerRows.some((e) => e.key === t && e.value),
        )
      ),
    ty = async ({ modelInfo, messages, options = {} }) => {
      let modelID = modelInfo.modelID;
      if (runTestFromServer) {
        let l = await fetch("/api/hosted/run_test_completions", {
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
        if (!l.ok) {
          let e = Error((await l.json()).userMessage || i18n._(O));
          e.status = l.status;
          throw e;
        }
        return await l.json();
      }
      return await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
        model: modelID,
        modelInfo,
        messages,
        options,
      });
    },
    tw = async (e) => {
      let t = async ({ modelInfo, messages, options = {} }) => {
          try {
            let a,
              l = await ty({
                modelInfo,
                messages,
                options,
              });
            if (
              l?.status &&
              ((a = l.status), [401, 403, 429].includes(a) || a >= 500)
            )
              return void console.warn("Capability probe failed", l);
            return !!(l && l.response && !l.error);
          } catch (e) {
            console.warn("Capability probe failed", e);
            return;
          }
        },
        s = ti(e.apiType),
        a = s.includes("promptCachingEnabled")
          ? t({
              modelInfo: {
                ...e,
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
        l = [
          [
            "systemMessageSupported",
            t({
              modelInfo: {
                ...e,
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
            t({
              modelInfo: {
                ...e,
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
            t({
              modelInfo: {
                ...e,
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
            t({
              modelInfo: {
                ...e,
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
            t({
              modelInfo: {
                ...e,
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
            t({
              modelInfo: {
                ...e,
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
            t({
              modelInfo: {
                ...e,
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
          ["promptCachingSupported", a],
        ],
        i = Object.fromEntries(
          await Promise.all(l.map(async ([e, t]) => [e, await t])),
        ),
        d = hasProviderTools(e.apiType),
        r = Object.fromEntries(
          providerToolDefinitions.map((e) => [
            e.id,
            !!d && void 0 === i.pluginSupported && void 0,
          ]),
        );
      if (i.pluginSupported && d)
        for (let [s, a] of await Promise.all(
          providerToolDefinitions.map(async (s) => [
            s.id,
            await t({
              modelInfo: {
                ...e,
                pluginSupported: true,
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                providerTools: [s.id],
              },
            }),
          ]),
        ))
          r[s] = a;
      let n = Object.entries(r)
          .filter(([, e]) => e)
          .map(([e]) => e),
        o = [],
        c = Object.fromEntries(s.map((e) => [e, false]));
      if (s.includes("contextLimit")) {
        o.push("contextLimit");
        c.contextLimit = true;
      }
      i.promptCachingSupported &&
        s.includes("promptCachingEnabled") &&
        o.push("promptCachingEnabled");
      s.includes("promptCachingEnabled") &&
        (c.promptCachingEnabled = i.promptCachingSupported);
      i.thinkingSupported &&
        s.includes("reasoningEffort") &&
        o.push("reasoningEffort");
      s.includes("reasoningEffort") &&
        (c.reasoningEffort = i.thinkingSupported);
      let p = {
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
      for (let [a, l] of await Promise.all(
        s
          .filter(
            (e) =>
              ![
                "contextLimit",
                "promptCachingEnabled",
                "reasoningEffort",
              ].includes(e) && p[e],
          )
          .map(async (s) => [
            s,
            await t({
              modelInfo: {
                ...e,
                supportedParameters: [s],
              },
              messages: [
                {
                  role: "user",
                  content: 'Reply "1"',
                },
              ],
              options: {
                [s]: p[s],
              },
            }),
          ]),
      )) {
        c[a] = l;
        l && o.push(a);
      }
      tx({
        status: "completed",
        result: {
          features: {
            systemMessageSupported: i.systemMessageSupported,
            streamOutputSupported: i.streamOutputSupported,
            pluginSupported: i.pluginSupported,
            visionSupported: i.visionSupported,
            pdfSupported: i.pdfSupported,
            externalImageURLSupported: i.externalImageURLSupported,
            thinkingSupported: i.thinkingSupported,
            promptCachingSupported: i.promptCachingSupported,
          },
          providerTools: r,
          supportedParameters: c,
        },
      });
      return {
        ...i,
        providerTools: n,
        providerToolResults: r,
        supportedParameters: o,
        supportedParameterResults: c,
      };
    },
    tk = async () => {
      let e = tb;
      if ("import-json" === e$) {
        (e = ((e) => {
          if (!e || e.length < 1)
            throw Error(
              Z({
                id: "bTU6b0",
              }),
            );
          let t = {};
          try {
            t = JSON.parse(e);
          } catch {
            throw Error(
              Z({
                id: "DlNlmg",
              }),
            );
          }
          let s = [
              "title",
              t?.apiType === "bedrock-claude" ? null : "endpoint",
              "modelID",
              "apiType",
              "contextLength",
              "pluginSupported",
              "visionSupported",
            ].filter(Boolean),
            a = ["key", "value"],
            l = ["key", "value", "type"];
          if (!s.every((e) => Object.prototype.hasOwnProperty.call(t, e))) {
            let e = s.find((e) => !Object.prototype.hasOwnProperty.call(t, e));
            throw Error(
              Z({
                id: "lRVSrT",
              }) + ` ${e}`,
            );
          }
          if (
            t.headerRows &&
            t.headerRows.length > 0 &&
            !t.headerRows.every((e) => a.every((t) => t in e))
          )
            throw Error(
              Z({
                id: "ZHX2Nv",
              }),
            );
          if (
            t.bodyRows &&
            t.bodyRows.length > 0 &&
            !t.bodyRows.every((e) => l.every((t) => t in e))
          )
            throw Error(
              Z({
                id: "OvyFOO",
              }),
            );
          if ("bedrock-claude" === t.apiType && !tv(t))
            throw Error(
              Z({
                id: "EsZXjW",
              }),
            );
          return t;
        })(e1)).id = uuidv4();
        e.skipAPIKey = true;
        showPricingInput || delete e.pricePerMillionTokens;
        e?.headerRows &&
          e.headerRows.forEach((e) => {
            e.id = uuidv4();
          });
        e?.bodyRows &&
          e.bodyRows.forEach((e) => {
            e.id = uuidv4();
          });
      }
      if ("input-manually" === e$ && "bedrock-claude" === eg && !tv(tb))
        throw Error(
          Z({
            id: "KtsNzw",
          }),
        );
      let t = await ty({
        modelInfo: e,
        messages: [
          {
            role: "user",
            content: 'Reply "1"',
          },
        ],
      });
      if (t && t.response?.content) return e;
      let endpoint = e.endpoint;
      if (t?.serverError?.code === "endpoint_not_allowed" && endpoint)
        throw Error(
          Z({
            id: "68WwLM",
            values: {
              endpointToCheck: endpoint,
            },
          }),
        );
      let a = !!(
        e.useTypingMindProxy &&
        (null === e.expireTypingMindProxyAt ||
          Date.now() < e.expireTypingMindProxyAt)
      );
      if (
        !runTestFromServer &&
        !a &&
        navigator.onLine &&
        endpoint &&
        (await checkEndpointReachability(endpoint)).isCORSBlocked
      ) {
        tm("advanced");
        throw Object.assign(
          Error(
            Z({
              id: "cefIJ3",
            }),
          ),
        );
      }
      throw Error(
        t?.error ||
          Z({
            id: "Yyo7E4",
          }),
      );
    },
    tN = async (t) => {
      if ("import-json" === e$) {
        await onAdd([
          {
            ...t,
            createdAt: new Date(),
          },
        ]);
        onClose?.();
      } else if (
        ("bedrock-claude" === t.apiType ? tv(t) : ec) &&
        el &&
        ex &&
        eg
      ) {
        tg
          ? await onUpdate(t)
          : await onAdd([
              {
                ...t,
                id: uuidv4(),
                createdAt: new Date(),
              },
            ]);
        ea("");
        ei("");
        er("");
        eo("");
        ep("");
        eh("");
        ef("openai");
        tc(ti("openai"));
        eu(128e3);
        eb(false);
        eN([]);
        eA([]);
        e_(true);
        tl({
          prompt: "",
          completion: "",
          cache_creation: "",
          cache_read: "",
        });
        setEnabled2(td);
        setEnabled(false);
        eX(null);
        onClose?.();
      } else
        ey(
          Z({
            id: "wwrAsK",
          }),
        );
    },
    tS = async () => {
      setLocked(true);
      ey("");
      try {
        let e = await tk();
        await tN(e);
      } catch (e) {
        console.error(e);
        ey(e.message || i18n._(O));
      } finally {
        setLocked(false);
      }
    },
    tA = async () => {
      setLocked(true);
      ey("");
      tm("capabilities");
      requestAnimationFrame(() => {
        divRef.current?.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
      });
      tx({
        status: "testing",
        result: null,
      });
      try {
        var e;
        let t = await tk();
        e = await tw(t);
        ez(!!e.systemMessageSupported);
        eW(!!e.streamOutputSupported);
        eD(!!e.pluginSupported);
        eE(!!e.visionSupported);
        eU(!!e.pdfSupported);
        e_(!!e.externalImageURLSupported);
        eF(!!e.thinkingSupported);
        eV(!!e.promptCachingSupported);
        eZ(e.providerTools || []);
        tc(e.supportedParameters || []);
      } catch (e) {
        console.error(e);
        tx({
          status: "failed",
          result: null,
        });
        ey(e.message || i18n._(O));
      } finally {
        setLocked(false);
      }
    },
    tC = async () => {
      setLocked(true);
      ey("");
      try {
        await tN(tb);
      } catch (e) {
        console.error(e);
        ey(e.message || i18n._(O));
      } finally {
        setLocked(false);
      }
    },
    tM = async () => {
      "input-manually" === e$ && enabled2
        ? "completed" === tu.status
          ? await tC()
          : await tA()
        : await tS();
    },
    tO = async () => {
      te(true);
      ey("");
      try {
        let e = await fetch("https://openrouter.ai/api/v1/models/user", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${e5}`,
            "Content-Type": "application/json",
          },
        });
        if (401 === e.status || 403 === e.status)
          return void ey(
            Z({
              id: "zEycHG",
            }),
          );
        if (e.status >= 400) {
          let t = await e.json();
          ey(t.userMessage || i18n._(O));
          return;
        }
        if (!e.ok) return void ey(i18n._(O));
        let t = ((await e.json()).data || []).map(mapOpenRouterModel);
        setModels(t);
        setSelectedOrModels([]);
      } catch (e) {
        ey(i18n._(O));
        console.error("or test failed", e);
      } finally {
        te(false);
      }
    },
    tI = async () => {
      ts(true);
      ey("");
      try {
        await onAdd(
          selectedOrModels.map((e) => ({
            ...e,
            id: uuidv4(),
            bodyRows: e.bodyRows?.map((e) => ({
              ...e,
              id: uuidv4(),
            })),
            headerRows: [
              {
                id: uuidv4(),
                key: "Authorization",
                value: `Bearer ${e5}`,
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
              ? e.pricePerMillionTokens
              : void 0,
            createdAt: new Date(),
          })),
        );
        onClose?.();
      } catch (e) {
        console.error(e);
        ey(e.message || i18n._(O));
      } finally {
        ts(false);
      }
    },
    tT = ({ id: e, label: label2 }) => (
      <div>
        <label className={formLabelClasses}>{label2}</label>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
            <span className="text-gray-500">$</span>
          </div>
          <input
            data-element-id="custom-model-pricing-input"
            data-element-key={e}
            type="text"
            placeholder="0.00"
            className={joinClassNames(
              modelInputClasses,
              "!ps-7 !pe-[112px] min-w-[80px]",
            )}
            autoComplete="off"
            value={ta[e]}
            onChange={(t) =>
              tl((s) => ({
                ...s,
                [e]: t.target.value,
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
    tD = ({
      key,
      enabled: s,
      setEnabled: a,
      label: label2,
      description,
      checkValue,
    }) => {
      if (!enabled2)
        return (
          <LabeledToggleSwitch
            data-element-id="custom-model-capability-checkbox"
            data-element-key={key}
            enabled={s}
            setEnabled={a}
            locked={locked}
            label={label2}
            description={description}
            key={key}
          />
        );
      let n =
          "completed" === tu.status
            ? void 0 === checkValue
              ? "failed"
              : checkValue
                ? "supported"
                : "unsupported"
            : tu.status,
        o = {
          idle: {
            className: "text-slate-400 dark:text-slate-500",
            tooltip: Z({
              id: "-1sr39",
            }),
            icon: <MagicWandIcon width={18} height={18} />,
          },
          testing: {
            className: "text-blue-600 dark:text-blue-400",
            tooltip: Z({
              id: "iKvAeG",
            }),
            icon: <RadialSpinnerIcon width={18} height={18} />,
          },
          supported: {
            className: "text-green-600 dark:text-green-400",
            tooltip: Z({
              id: "AYbtd_",
            }),
            icon: <SidebarIconButton width={18} height={18} />,
          },
          unsupported: {
            className: "text-red-600 dark:text-red-400",
            tooltip: Z({
              id: "7aaD1O",
            }),
            icon: <ProhibitedAndGridIcons width={18} height={18} />,
          },
          failed: {
            className: "text-orange-600 dark:text-orange-400",
            tooltip: Z({
              id: "-Bjgte",
            }),
            icon: <WarningTriangleIcon width={18} height={18} />,
          },
        }[n];
      return (
        <div className="flex items-center justify-start" key={key}>
          <div className="inline-flex items-center justify-start flex-shrink-0 w-full">
            <span
              className={joinClassNames(
                "inline-flex shrink-0 h-6 w-11 items-center justify-center",
                o.className,
              )}
              data-tooltip-id="global"
              data-tooltip-content={o.tooltip}
              data-tooltip-place="top"
            >
              {o.icon}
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
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight">
            {tg ? <Trans id="9GiKKG" /> : <Trans id="d2W4ef" />}
          </h1>
          <a
            data-element-id="custom-model-docs-link"
            href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
            target="_blank"
            rel="noopener"
            className="shrink-0 text-slate-400 transition-colors hover:text-blue-500 dark:text-slate-500 dark:hover:text-blue-400"
            data-tooltip-id="global"
            data-tooltip-content={Z({
              id: "gxcccc",
            })}
            aria-label={Z({
              id: "gxcccc",
            })}
          >
            <ExternalLinkIcon width={18} height={18} />
          </a>
        </div>
        {tg ? null : (
          <div className="flex gap-1 antialiased flex-shrink-0 justify-start max-w-full overflow-x-auto">
            <div className="inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
              {q.map((e) => (
                <button
                  data-element-id="custom-model-input-method-tab"
                  data-element-key={e.id}
                  type="button"
                  onClick={() => {
                    e0(e.id);
                    tm("authentication");
                    ei("");
                    er("");
                    eo("");
                    ep("");
                    eh("");
                    ef("openai");
                    tc(ti("openai"));
                    eu(128e3);
                    eb(false);
                    eN([]);
                    eA([]);
                    e_(true);
                    ey("");
                    e2("");
                    tl({
                      prompt: "",
                      completion: "",
                      cache_creation: "",
                      cache_read: "",
                    });
                    setEnabled2(td);
                    setEnabled(false);
                    eX(null);
                    eM("no-auth");
                    eI([
                      {
                        id: uuidv4(),
                        key: "Authorization",
                        value: "",
                      },
                    ]);
                    e4("");
                    setModels([]);
                    setSelectedOrModels([]);
                    tx({
                      status: "idle",
                      result: null,
                    });
                  }}
                  disabled={locked || e8 || tt}
                  className={joinClassNames(
                    "px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap",
                    e$ === e.id
                      ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50",
                  )}
                  key={e.id}
                >
                  {e.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="pt-2">
        {"input-manually" === e$ ? (
          <form
            data-element-id="custom-model-manual-form"
            id="manual-form"
            onSubmit={(e) => {
              e.preventDefault();
              tM();
            }}
          >
            <div className="space-y-3">
              <div className="grid grid-cols-[1fr_auto] gap-3 items-end">
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="6YtxFj" />{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    data-element-id="custom-model-name-input"
                    type="text"
                    placeholder={G("Kimi 2.5")}
                    className={modelInputClasses}
                    value={el}
                    onChange={(e) => ei(e.target.value)}
                    disabled={locked}
                    required={true}
                  />
                </div>
                {showIconInput ? (
                  <div className="flex items-center gap-2">
                    {en ? (
                      <img
                        src={en}
                        alt={""}
                        className="w-11 h-11 rounded-xl object-cover border border-slate-900/20 dark:border-white/20"
                      />
                    ) : (
                      <div className="w-11 h-11 flex items-center justify-center text-xs text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 rounded-xl border-dashed">
                        <Trans id="wwu18a" />
                      </div>
                    )}
                    <ImageUploader
                      onLoadingStateChanged={et}
                      onUploaded={(e) => eo(e)}
                      disabled={locked}
                      isPublic={uploadIconAsPublic}
                    />
                    {en ? (
                      <button
                        data-element-id="custom-model-icon-remove-button"
                        type="button"
                        onClick={() => eo("")}
                        className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none disabled:text-neutral-400 disabled:hover:bg-transparent dark:disabled:text-neutral-500"
                        disabled={locked || ee}
                      >
                        <Trans id="t_YqKh" />
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="IzB3v0" />{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    data-element-id="custom-model-id-input"
                    dir="ltr"
                    type="text"
                    placeholder={G("kimi-2.5")}
                    className={modelInputClasses}
                    autoComplete="off"
                    value={ex}
                    onChange={(e) => eh(e.target.value)}
                    disabled={locked}
                    required={true}
                  />
                </div>
                <div>
                  <label className={formLabelClasses}>
                    <Trans id="wmnTZp" />{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    data-element-id="custom-model-context-length-input"
                    type="text"
                    placeholder={G("128000")}
                    className={modelInputClasses}
                    autoComplete="off"
                    value={em}
                    onChange={(e) => eu(Number(e.target.value) || 0)}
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
                    placeholder={Z({
                      id: "H9-kKC",
                    })}
                    className={modelInputClasses}
                    value={ed}
                    onChange={(e) => er(e.target.value)}
                    disabled={locked}
                  />
                </div>
              ) : null}
            </div>
            <div className="mt-4 border-b border-slate-200 dark:border-white/20">
              <TabBar
                data-element-id="custom-model-section-tab-list"
                tabList={tf}
                selectedTab={tf.find((e) => e.id === tp)}
                setSelectedTab={(e) => tm(e.id)}
                disabled={locked}
                className="border-none -mb-0.5"
              />
            </div>
            <div className="pt-4">
              {"authentication" === tp ? (
                renderModelApiOptions({
                  eg,
                  eM,
                  eI,
                  ef,
                  tc,
                  ti,
                  locked,
                  showClaudeBedrockOption,
                  G,
                  ec,
                  ep,
                  eC,
                  Z,
                  eO,
                })
              ) : "capabilities" === tp ? (
                renderCustomModelCapabilitiesAutoCheckCheckbox({
                  enabled2,
                  setEnabled2,
                  locked,
                  Z,
                  tD,
                  eR,
                  ez,
                  tu,
                  eB,
                  eW,
                  eT,
                  eD,
                  eP,
                  eE,
                  eL,
                  eU,
                  eK,
                  e_,
                  eY,
                  eF,
                  eH,
                  eV,
                  eJ,
                  eZ,
                  Q,
                  ti,
                  eg,
                  to,
                  tc,
                })
              ) : "pricing" === tp ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 gap-x-3">
                  {tT({
                    id: "prompt",
                    label: Z({
                      id: "jEYe4x",
                    }),
                  })}
                  {tT({
                    id: "completion",
                    label: Z({
                      id: "EgVu-4",
                    }),
                  })}
                  {tT({
                    id: "cache_creation",
                    label: Z({
                      id: "l6s3wA",
                    }),
                  })}
                  {tT({
                    id: "cache_read",
                    label: Z({
                      id: "YCXpaX",
                    }),
                  })}
                </div>
              ) : "advanced" === tp ? (
                renderModelHeaders({
                  ek,
                  Z,
                  locked,
                  eN,
                  eS,
                  eA,
                  showProxyOptions,
                  enabled,
                  setEnabled,
                  eQ,
                  eX,
                })
              ) : (
                void 0
              )}
            </div>
          </form>
        ) : null}
        {"import-json" === e$ ? (
          <form
            data-element-id="custom-model-import-json-form"
            id="manual-form"
            onSubmit={(e) => {
              e.preventDefault();
              tS();
            }}
          >
            <div className="space-y-4">
              <textarea
                dir="ltr"
                data-element-id="custom-model-json-textarea"
                value={e1}
                onChange={(e) => e2(e.target.value)}
                name="json-file"
                id="json-file"
                className="block w-full p-4 text-sm font-mono bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl leading-6"
                placeholder={Z({
                  id: "rcutoA",
                })}
                rows={14}
              />
            </div>
          </form>
        ) : null}
        {"import-openrouter" === e$ ? (
          <div className="space-y-5">
            <div>
              <label className={formLabelClasses}>
                <Trans id="gIGMO1" /> <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  dir="ltr"
                  data-element-id="custom-model-openrouter-api-key-input"
                  type="password"
                  disabled={e8}
                  value={e5}
                  onChange={(e) => e4(e.target.value)}
                  placeholder={Z({
                    id: "hITuUq",
                  })}
                  className={modelInputClasses}
                  onKeyDown={(e) => {
                    if ("Enter" === e.key && e5) {
                      e.preventDefault();
                      tO();
                    }
                  }}
                />
                <ThemedButton
                  data-element-id="custom-model-openrouter-load-button"
                  onClick={tO}
                  disabled={e8 || !e5}
                  className="!h-11 flex-shrink-0"
                >
                  {e8 ? <LoadingSpinner /> : null}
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
          </div>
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
        {ev ? (
          <p className="text-sm text-red-600 dark:text-red-400">{ev}</p>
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
          {"import-openrouter" === e$ ? (
            <ThemedButton
              data-element-id="custom-model-openrouter-import-button"
              onClick={tI}
              disabled={tt || loading || 0 === selectedOrModels.length}
            >
              {tt || loading ? <LoadingSpinner /> : null}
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
              disabled={locked || loading || ee}
            >
              {locked || loading || ee ? <LoadingSpinner /> : null}
              <span>
                {"input-manually" === e$ &&
                enabled2 &&
                "completed" === tu.status ? (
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
