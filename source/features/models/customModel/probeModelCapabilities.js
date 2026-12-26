import { hasProviderTools } from "../../providers/openai/OpenAIChatCompletionsAdapter.js";
import { providerToolDefinitions } from "../../providers/providerTools.js";
import { SHORT_QUESTION, capabilityProbes, parameterProbeValues } from "./capabilityProbes.js";

const isServiceProblem = (status) => [401, 403, 429].includes(status) || status >= 500;

/** Runs `check` for every name at once and returns `{ name: result }`. */
async function checkAll(names, check) {
  return Object.fromEntries(
    await Promise.all(names.map(async (name) => [name, await check(name)])),
  );
}

/**
 * Finds out what a custom model can do by sending it small test requests.
 * A result is `undefined` when the test itself could not be done.
 */
export async function probeModelCapabilities(
  { getParameterGroup, runModelTest, setTestResponse },
  modelInfo,
) {
  const checkSupport = async ({ modelInfo: probeModelInfo, messages, options = {} }) => {
    try {
      const testOutcome = await runModelTest({
        modelInfo: { ...modelInfo, ...probeModelInfo },
        messages: structuredClone(messages),
        options: structuredClone(options),
      });
      if (testOutcome?.status && isServiceProblem(testOutcome.status)) {
        console.warn("Capability probe failed", testOutcome);
        return undefined;
      }
      return !!(testOutcome && testOutcome.response && !testOutcome.error);
    } catch (error) {
      console.warn("Capability probe failed", error);
      return undefined;
    }
  };

  const parameterGroup = getParameterGroup(modelInfo.apiType);

  const features = await checkAll(Object.keys(capabilityProbes), (capability) => {
    const { requiredParameter, ...probe } = capabilityProbes[capability];
    const isApplicable = !requiredParameter || parameterGroup.includes(requiredParameter);
    return isApplicable ? checkSupport(probe) : false;
  });

  const checkProviderTools = () => {
    const providerToolIDs = providerToolDefinitions.map((definition) => definition.id);
    const supportsProviderTools = hasProviderTools(modelInfo.apiType);
    if (supportsProviderTools && features.pluginSupported) {
      return checkAll(providerToolIDs, (providerToolID) =>
        checkSupport({
          modelInfo: { pluginSupported: true },
          messages: SHORT_QUESTION,
          options: { providerTools: [providerToolID] },
        }),
      );
    }
    const isUnknown = supportsProviderTools && features.pluginSupported === undefined;
    return checkAll(providerToolIDs, () => (isUnknown ? undefined : false));
  };
  const providerToolResults = await checkProviderTools();

  // These three are already known, so they need no request of their own.
  const knownParameters = {
    contextLimit: true,
    promptCachingEnabled: features.promptCachingSupported,
    reasoningEffort: features.thinkingSupported,
  };
  const knownNames = Object.keys(knownParameters).filter((name) => parameterGroup.includes(name));
  const testedNames = parameterGroup.filter(
    (name) => !(name in knownParameters) && parameterProbeValues[name],
  );
  const testedParameters = await checkAll(testedNames, (name) =>
    checkSupport({
      modelInfo: { supportedParameters: [name] },
      messages: SHORT_QUESTION,
      options: { [name]: parameterProbeValues[name] },
    }),
  );
  const allResults = { ...knownParameters, ...testedParameters };
  const supportedParameterResults = Object.fromEntries(
    parameterGroup.map((name) => [name, name in allResults ? allResults[name] : false]),
  );

  setTestResponse({
    status: "completed",
    result: {
      features,
      providerTools: providerToolResults,
      supportedParameters: supportedParameterResults,
    },
  });
  return {
    ...features,
    providerTools: Object.keys(providerToolResults).filter((id) => providerToolResults[id]),
    providerToolResults,
    supportedParameters: [...knownNames, ...testedNames].filter(
      (name) => supportedParameterResults[name],
    ),
    supportedParameterResults,
  };
}
