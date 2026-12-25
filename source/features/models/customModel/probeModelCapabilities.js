import { SAMPLE_PDF_DATA_URL } from "../modelsHelpers.js";
import { hasProviderTools } from "../../providers/openai/OpenAIChatCompletionsAdapter.js";
import { providerToolDefinitions } from "../../providers/providerTools.js";

export async function probeModelCapabilities(
  { getParameterGroup, runModelTest, setResponse },
  modelInfo,
) {
  const checkSupport = async ({ modelInfo, messages, options = {} }) => {
    try {
      let status;
      const testOutcome = await runModelTest({
        modelInfo,
        messages,
        options,
      });
      if (testOutcome?.status) {
        status = testOutcome.status;
        if ([401, 403, 429].includes(status) || status >= 500) {
          console.warn("Capability probe failed", testOutcome);
          return;
        }
      }
      return !!(testOutcome && testOutcome.response && !testOutcome.error);
    } catch (error) {
      console.warn("Capability probe failed", error);
      return;
    }
  };
  const parameterGroup = getParameterGroup(modelInfo.apiType);
  const promptCachingProbe = parameterGroup.includes("promptCachingEnabled")
    ? checkSupport({
        modelInfo: {
          ...modelInfo,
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
    : Promise.resolve(false);
  const capabilityChecks = [
    [
      "systemMessageSupported",
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
                    description: "The first argument of the test function.",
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
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
      checkSupport({
        modelInfo: {
          ...modelInfo,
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
    ["promptCachingSupported", promptCachingProbe],
  ];
  const capabilityResults = Object.fromEntries(
    await Promise.all(
      capabilityChecks.map(async ([capability, promise]) => [
        capability,
        await promise,
      ]),
    ),
  );
  const supportsProviderTools = hasProviderTools(modelInfo.apiType);
  const providerToolResults = Object.fromEntries(
    providerToolDefinitions.map((providerToolDefinition) => [
      providerToolDefinition.id,
      !!supportsProviderTools &&
        capabilityResults.pluginSupported === undefined &&
        undefined,
    ]),
  );
  if (capabilityResults.pluginSupported && supportsProviderTools) {
    for (const [providerToolID, isToolSupported] of await Promise.all(
      providerToolDefinitions.map(async (providerToolDefinition) => [
        providerToolDefinition.id,
        await checkSupport({
          modelInfo: {
            ...modelInfo,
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
      providerToolResults[providerToolID] = isToolSupported;
  }
  const supportedProviderTools = Object.entries(providerToolResults)
    .filter(([, providerToolResult]) => providerToolResult)
    .map(([toolName]) => toolName);
  const supportedParameters = [];
  const modelParameters = Object.fromEntries(
    parameterGroup.map((item) => [item, false]),
  );
  if (parameterGroup.includes("contextLimit")) {
    supportedParameters.push("contextLimit");
    modelParameters.contextLimit = true;
  }
  if (
    capabilityResults.promptCachingSupported &&
    parameterGroup.includes("promptCachingEnabled")
  ) {
    supportedParameters.push("promptCachingEnabled");
  }
  if (parameterGroup.includes("promptCachingEnabled")) {
    modelParameters.promptCachingEnabled =
      capabilityResults.promptCachingSupported;
  }
  if (
    capabilityResults.thinkingSupported &&
    parameterGroup.includes("reasoningEffort")
  ) {
    supportedParameters.push("reasoningEffort");
  }
  if (parameterGroup.includes("reasoningEffort")) {
    modelParameters.reasoningEffort = capabilityResults.thinkingSupported;
  }
  const testParameters = {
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
  for (const [supportedParameter, isParameterSupported] of await Promise.all(
    parameterGroup
      .filter(
        (item) =>
          !["contextLimit", "promptCachingEnabled", "reasoningEffort"].includes(
            item,
          ) && testParameters[item],
      )
      .map(async (item) => [
        item,
        await checkSupport({
          modelInfo: {
            ...modelInfo,
            supportedParameters: [item],
          },
          messages: [
            {
              role: "user",
              content: 'Reply "1"',
            },
          ],
          options: {
            [item]: testParameters[item],
          },
        }),
      ]),
  )) {
    modelParameters[supportedParameter] = isParameterSupported;
    if (isParameterSupported) {
      supportedParameters.push(supportedParameter);
    }
  }
  setResponse({
    status: "completed",
    result: {
      features: {
        systemMessageSupported: capabilityResults.systemMessageSupported,
        streamOutputSupported: capabilityResults.streamOutputSupported,
        pluginSupported: capabilityResults.pluginSupported,
        visionSupported: capabilityResults.visionSupported,
        pdfSupported: capabilityResults.pdfSupported,
        externalImageURLSupported: capabilityResults.externalImageURLSupported,
        thinkingSupported: capabilityResults.thinkingSupported,
        promptCachingSupported: capabilityResults.promptCachingSupported,
      },
      providerTools: providerToolResults,
      supportedParameters: modelParameters,
    },
  });
  return {
    ...capabilityResults,
    providerTools: supportedProviderTools,
    providerToolResults,
    supportedParameters,
    supportedParameterResults: modelParameters,
  };
}
