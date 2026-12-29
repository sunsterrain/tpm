import {
  REASONING_EFFORT_RATIOS,
  CLAUDE_MIN_THINKING_BUDGET,
} from "../../../shared/constants/ApplicationConstants.ts";

/** How the chosen reasoning effort becomes Claude's thinking settings: a token budget, or adaptive thinking. */
export function createClaudeThinkingTransformers({
  thinkingSupported,
  reasoningEffort,
  maxOutputTokens,
  thinkingOptions,
}: {
  thinkingSupported: string | boolean | undefined;
  reasoningEffort: any;
  maxOutputTokens: any;
  thinkingOptions: Record<string, any> | undefined;
}) {
  return {
    claudeThinkingBudget: () => {
      if (!thinkingSupported) return null;
      const thinkingBudget = thinkingSupported
        ? Math.max(
            Math.trunc((REASONING_EFFORT_RATIOS[reasoningEffort] ?? 0.5) * maxOutputTokens),
            CLAUDE_MIN_THINKING_BUDGET,
          )
        : 0;
      if (thinkingBudget >= maxOutputTokens) {
        const streamError: any = Error(
          "Enabling thinking requires increasing max tokens to at least " + (thinkingBudget + 1000),
        );
        streamError.code = "invalid_parameter";
        throw streamError;
      }
      return [
        {
          keyName: "thinking.type",
          value: "enabled",
        },
        {
          keyName: "thinking.display",
          value: thinkingOptions ? "summarized" : "omitted",
        },
        {
          keyName: "thinking.budget_tokens",
          value: thinkingBudget,
        },
      ];
    },
    claudeThinkingAdaptive: ({ parameterDefinition }: { parameterDefinition: any }) => {
      if (!thinkingSupported) return null;
      const parameterDefinitionOptions = parameterDefinition?.options;
      let supportedEffort = reasoningEffort;
      if (
        Array.isArray(parameterDefinitionOptions) &&
        !parameterDefinitionOptions.includes(reasoningEffort)
      ) {
        supportedEffort = null;
      }
      const parameterOverrides = [
        {
          keyName: "thinking.type",
          value: "adaptive",
        },
        {
          keyName: "thinking.display",
          value: thinkingOptions ? "summarized" : "omitted",
        },
      ];
      if (supportedEffort) {
        parameterOverrides.push({
          keyName: "output_config.effort",
          value: supportedEffort,
        });
      }
      return parameterOverrides;
    },
  };
}
