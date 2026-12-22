export function createProviders() {
  return [
    {
      id: "openai",
      title: "OpenAI",
      iconURL: "/assets/providers/openai-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "{endpoint}",
        },
        {
          type: "openai-response-api",
          endpoint: "{responsesAPIEndpoint}",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          placeholder: "sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "openAIOrgID",
          label: "Org ID",
          description:
            "Optional OpenAI organization ID used to scope requests to your org.",
          type: "text",
          placeholder: "org-xxxxxxxxxxxxxxxxxxxxxxxx",
          defaultValue: "",
        },
        {
          name: "endpoint",
          label: "Chat Completions Endpoint",
          description:
            "API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, the endpoint must be 100% compatible with OpenAI's Chat Completion endpoint; otherwise, the app functionalities may not work properly.",
          type: "text",
          placeholder: "https://api.openai.com/v1/chat/completions",
          defaultValue: "https://api.openai.com/v1/chat/completions",
        },
        {
          name: "responsesAPIEndpoint",
          label: "Responses API Endpoint",
          description: "API endpoint used for OpenAI Responses API requests.",
          type: "text",
          placeholder: "https://api.openai.com/v1/responses",
          defaultValue: "https://api.openai.com/v1/responses",
        },
        {
          name: "whisperEndpoint",
          label: "Whisper Endpoint",
          description:
            "API endpoint used for OpenAI Whisper transcription requests.",
          type: "text",
          placeholder: "https://api.openai.com/v1/audio/transcriptions",
          defaultValue: "https://api.openai.com/v1/audio/transcriptions",
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
        {
          key: "OpenAI-Organization",
          value: "{openAIOrgID}",
        },
      ],
      testAPIKeyEndpoint: "https://api.openai.com/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/openai-(gpt-5-gpt-4.1)",
    },
    {
      id: "anthropic",
      title: "Anthropic",
      iconURL: "/assets/providers/anthropic-logo.jpg",
      apiTypes: [
        {
          type: "claude",
          endpoint: "{endpoint}",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          placeholder: "sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "endpoint",
          label: "Endpoint",
          description: "API endpoint used for Anthropic Messages requests.",
          type: "text",
          placeholder: "https://api.anthropic.com/v1/messages",
          defaultValue: "https://api.anthropic.com/v1/messages",
        },
      ],
      headerRows: [
        {
          key: "x-api-key",
          value: "{apiKey}",
        },
        {
          key: "anthropic-dangerous-direct-browser-access",
          value: "true",
        },
        {
          key: "anthropic-version",
          value: "2023-06-01",
        },
      ],
      testAPIKeyEndpoint: "https://api.anthropic.com/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/anthropic-claude",
    },
    {
      id: "google",
      title: "Google",
      iconURL: "/assets/providers/gemini-logo.jpg",
      apiTypes: [
        {
          type: "gemini",
          endpoint: "{endpoint}",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          placeholder: "AIzaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "endpoint",
          label: "Endpoint",
          description: "API endpoint used for Google Gemini requests.",
          type: "text",
          placeholder:
            "https://generativelanguage.googleapis.com/v1beta/models",
          defaultValue:
            "https://generativelanguage.googleapis.com/v1beta/models",
        },
      ],
      headerRows: [
        {
          key: "x-goog-api-key",
          value: "{apiKey}",
        },
      ],
      testAPIKeyEndpoint:
        "https://generativelanguage.googleapis.com/v1beta/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/google-gemini-(gemini-3.1-nano-banana)",
    },
    {
      id: "openrouter",
      title: "OpenRouter",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://openrouter.ai/api/v1/chat/completions",
          supportedParameters: [
            "temperature",
            "presencePenalty",
            "frequencyPenalty",
            "topP",
            "maxTokens",
            "contextLimit",
            {
              name: "reasoningEffort",
              keyName: "reasoning_effort",
              type: "enum",
              options: ["none", "low", "medium", "high", "xhigh"],
            },
          ],
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "openrouter:web_search",
                },
              ],
            },
          ],
        },
        {
          type: "claude",
          endpoint: "https://openrouter.ai/api/v1/messages",
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "openrouter:web_search",
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for OpenRouter requests.",
          placeholder: "sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
        },
        {
          key: "X-Title",
          value: "TypingMind.com",
        },
        {
          key: "HTTP-Referer",
          value: "https://www.typingmind.com",
        },
      ],
      iconURL: "/assets/providers/openrouter-logo.png",
      testAPIKeyEndpoint: "https://openrouter.ai/api/v1/key",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/openrouter",
    },
    {
      id: "amazon-bedrock",
      title: "Amazon Bedrock",
      iconURL: "/assets/providers/amazon-bedrock-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint:
            "https://bedrock-runtime.{awsRegion}.amazonaws.com/openai/v1/chat/completions",
        },
      ],
      useTypingMindProxy: "{useTypingMindProxy}",
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Amazon Bedrock requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "awsRegion",
          label: "AWS Region",
          description:
            "The AWS Region where you created your API key, such as us-east-1.",
          type: "text",
          placeholder: "us-east-1",
          defaultValue: "us-east-1",
        },
        {
          name: "useTypingMindProxy",
          label: "Route requests via TypingMind Cloud",
          description:
            "Route Amazon Bedrock requests through TypingMind. Turn this off to connect to Amazon Bedrock directly.",
          type: "boolean",
          defaultValue: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testModelID: "amazon-bedrock/global.amazon.ergo-1.0",
      guideURL:
        "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html",
    },
    {
      id: "xai",
      title: "SpaceXAI",
      iconURL: "/assets/providers/xai-logo.jpg",
      apiTypes: [
        {
          type: "openai-response-api",
          endpoint: "https://api.x.ai/v1/responses",
          supportedParameters: [
            "temperature",
            "presencePenalty",
            "frequencyPenalty",
            "topP",
            "maxTokens",
            "contextLimit",
            {
              name: "reasoningEffort",
              keyName: "reasoning.effort",
              type: "enum",
              options: ["none", "low", "medium", "high"],
            },
          ],
          providerToolDefinitions: [
            {
              name: "PROVIDER_CODE_EXECUTION",
              definition: [
                {
                  type: "code_interpreter",
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for SpaceXAI API requests.",
          placeholder: "xai-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.x.ai/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/xai-(grok-ai)",
    },
    {
      id: "deepseek",
      title: "Deepseek",
      iconURL: "/assets/providers/deepseek-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.deepseek.com/chat/completions",
          supportedParameters: [
            {
              name: "reasoningEffort",
              keyName: "reasoning_effort",
              type: "enum",
              options: [
                "none",
                "minimal",
                "low",
                "medium",
                "high",
                "xhigh",
                "max",
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for DeepSeek API requests.",
          placeholder: "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.deepseek.com/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/deepseek-ai",
    },
    {
      id: "moonshotai",
      title: "Moonshot",
      iconURL: "/assets/providers/moonshotai-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.moonshot.ai/v1/chat/completions",
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "builtin_function",
                  function: {
                    name: "$web_search",
                  },
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Moonshot API requests.",
          placeholder: "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.moonshot.ai/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/moonshot-ai",
    },
    {
      id: "zai",
      title: "Z.AI",
      iconURL: "/assets/providers/zai-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.z.ai/api/paas/v4/chat/completions",
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "web_search",
                  web_search: {
                    enable: "True",
                    search_engine: "search-prime",
                    search_result: "False",
                    count: "5",
                    content_size: "high",
                  },
                },
              ],
            },
          ],
        },
      ],
      useTypingMindProxy: "{useTypingMindProxy}",
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Z.AI API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "useTypingMindProxy",
          label: "Route requests via TypingMind Cloud",
          description:
            "Z.AI blocks chat requests sent directly from the browser. Turn this on to send your Z.AI API key and chats, including attachments, through TypingMind servers to Z.AI.",
          type: "boolean",
          defaultValue: false,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.z.ai/api/paas/v4/models",
      guideURL: "https://docs.typingmind.com/manage-and-connect-ai-models/z.ai",
    },
    {
      id: "meta",
      title: "Meta",
      iconURL: "/assets/providers/meta-logo.jpg",
      apiTypes: [
        {
          type: "openai-response-api",
          endpoint: "https://api.meta.ai/v1/responses",
          supportedParameters: [
            "temperature",
            "topP",
            "maxTokens",
            "contextLimit",
            {
              name: "reasoningEffort",
              keyName: "reasoning.effort",
              type: "enum",
              options: ["minimal", "low", "medium", "high", "xhigh"],
            },
          ],
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "web_search",
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Meta Model API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.meta.ai/v1/models",
      guideURL: "https://dev.meta.ai/api-keys",
    },
    {
      id: "mistral",
      title: "Mistral",
      iconURL: "/assets/providers/mistral-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.mistral.ai/v1/chat/completions",
          supportedParameters: [
            "temperature",
            "presencePenalty",
            "frequencyPenalty",
            "topP",
            "maxTokens",
            "contextLimit",
            {
              name: "reasoningEffort",
              keyName: "reasoning_effort",
              type: "enum",
              options: ["none", "high"],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Mistral AI requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.mistral.ai/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/mistral-ai",
    },
    {
      id: "groq",
      title: "Groq",
      iconURL: "/assets/providers/groq-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.groq.com/openai/v1/chat/completions",
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "browser_search",
                },
              ],
            },
            {
              name: "PROVIDER_CODE_EXECUTION",
              definition: [
                {
                  type: "code_interpreter",
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Groq API requests.",
          placeholder:
            "gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.groq.com/openai/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/groq-api-(llama-3-mixtral-8x7b-gemma-7b)",
    },
    {
      id: "perplexity",
      title: "Perplexity AI",
      iconURL: "/assets/providers/perplexity-logo.jpg",
      apiTypes: [
        {
          type: "openai-response-api",
          endpoint: "https://api.perplexity.ai/v1/responses",
        },
        {
          type: "openai",
          endpoint: "https://api.perplexity.ai/chat/completions",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Perplexity API requests.",
          placeholder: "pplx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.perplexity.ai/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/perplexity-ai",
    },
    {
      id: "fireworks-ai",
      title: "Fireworks AI",
      iconURL: "/assets/providers/fireworks-ai-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.fireworks.ai/inference/v1/chat/completions",
          supportedParameters: [
            "temperature",
            "presencePenalty",
            "frequencyPenalty",
            "topP",
            "maxTokens",
            "contextLimit",
            {
              name: "reasoningEffort",
              keyName: "reasoning_effort",
              type: "enum",
              options: ["none", "low", "medium", "high", "xhigh"],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Fireworks AI requests.",
          placeholder: "fw_********************************",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.fireworks.ai/inference/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/fireworks-ai",
    },
    {
      id: "deepinfra",
      title: "Deepinfra",
      iconURL: "/assets/providers/deepinfra-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.deepinfra.com/v1/openai/chat/completions",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for DeepInfra requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.deepinfra.com/payment/checklist",
      testModelID: "deepinfra/deepseek-ai/DeepSeek-V4-Flash",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/deepinfra",
    },
    {
      id: "vercel",
      title: "Vercel AI Gateway",
      iconURL: "/assets/providers/vercel-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://ai-gateway.vercel.sh/v1/chat/completions",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Vercel AI Gateway API requests.",
          placeholder: "vck-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://ai-gateway.vercel.sh/v1/credits",
      testModelID: "vercel/openai/gpt-oss-20b",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/vercel",
    },
    {
      id: "chutes",
      title: "Chutes",
      iconURL: "/assets/providers/chutes-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://llm.chutes.ai/v1/chat/completions",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Chutes API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://llm.chutes.ai/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/chutes-ai",
    },
    {
      id: "alibaba",
      title: "Alibaba Cloud",
      iconURL: "/assets/providers/alibaba-logo.jpg",
      apiTypes: [
        {
          type: "openai-response-api",
          endpoint: "{endpoint}",
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "web_search",
                },
                {
                  type: "web_extractor",
                },
              ],
            },
            {
              name: "PROVIDER_CODE_EXECUTION",
              definition: [
                {
                  type: "code_interpreter",
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Alibaba Cloud DashScope requests.",
          placeholder: "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "endpoint",
          label: "Responses API Endpoint",
          description:
            "API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a custom endpoint, make sure it is a proxy server that already handles CORS requests.",
          type: "text",
          placeholder:
            "https://dashscope-us.aliyuncs.com/compatible-mode/v1/responses",
          defaultValue:
            "https://dashscope-us.aliyuncs.com/compatible-mode/v1/responses",
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint:
        "https://dashscope-us.aliyuncs.com/compatible-mode/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/alibaba-cloud",
    },
    {
      id: "ollama-cloud",
      title: "Ollama Cloud",
      iconURL: "/assets/providers/ollama-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "{endpoint}",
        },
      ],
      useTypingMindProxy: "{useTypingMindProxy}",
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Ollama Cloud API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "endpoint",
          label: "OpenAI Chat Completions Endpoint",
          description:
            "API endpoint used for Ollama Cloud OpenAI Chat Completions requests.",
          type: "text",
          placeholder: "https://ollama.com/v1/chat/completions",
          defaultValue: "https://ollama.com/v1/chat/completions",
        },
        {
          name: "useTypingMindProxy",
          label: "Route requests via TypingMind Cloud",
          description:
            "Route Ollama Cloud requests through TypingMind. Turn this off if your custom endpoint already handles requests.",
          type: "boolean",
          defaultValue: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://ollama.com/api/balance",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/ollama-cloud",
    },
    {
      id: "opencode-go",
      title: "OpenCode Go",
      iconURL: "/assets/providers/opencode-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "{endpoint}",
        },
        {
          type: "openai-response-api",
          endpoint: "{responsesEndpoint}",
        },
        {
          type: "claude",
          endpoint: "{messagesEndpoint}",
        },
      ],
      useTypingMindProxy: "{useTypingMindProxy}",
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for OpenCode Go API requests.",
          placeholder: "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "useTypingMindProxy",
          label: "Route requests via TypingMind Cloud",
          description:
            "Route OpenCode Go requests through TypingMind. Turn this off if your custom endpoint already handles requests.",
          type: "boolean",
          defaultValue: true,
        },
        {
          name: "endpoint",
          label: "OpenAI Chat Completions Endpoint",
          description:
            "API endpoint used for OpenCode Go OpenAI Chat Completions requests.",
          type: "text",
          placeholder: "https://opencode.ai/zen/go/v1/chat/completions",
          defaultValue: "https://opencode.ai/zen/go/v1/chat/completions",
        },
        {
          name: "responsesEndpoint",
          label: "Responses API Endpoint",
          description:
            "API endpoint used for OpenCode Go Responses API requests.",
          type: "text",
          placeholder: "https://opencode.ai/zen/go/v1/responses",
          defaultValue: "https://opencode.ai/zen/go/v1/responses",
        },
        {
          name: "messagesEndpoint",
          label: "Anthropic Messages API Endpoint",
          description:
            "API endpoint used for OpenCode Go Anthropic Messages API requests.",
          type: "text",
          placeholder: "https://opencode.ai/zen/go/v1/messages",
          defaultValue: "https://opencode.ai/zen/go/v1/messages",
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
        {
          key: "x-api-key",
          value: "{apiKey}",
          required: true,
        },
        {
          key: "anthropic-version",
          value: "2023-06-01",
        },
        {
          key: "x-opencode-session",
          value: "{chatID}",
        },
      ],
      testAPIKeyEndpoint: "https://opencode.ai/zen/go/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/open-code-go",
    },
    {
      id: "minimax",
      title: "MiniMax",
      iconURL: "/assets/providers/minimax-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.minimax.io/v1/chat/completions",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for MiniMax API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      bodyRows: [
        {
          key: "reasoning_split",
          value: "true",
          type: "boolean",
        },
      ],
      testAPIKeyEndpoint: "https://api.minimax.io/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/minimax",
    },
    {
      id: "xiaomi",
      title: "Xiaomi",
      iconURL: "/assets/providers/xiaomi-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.xiaomimimo.com/v1/chat/completions",
          providerToolDefinitions: [
            {
              name: "PROVIDER_WEB_SEARCH",
              definition: [
                {
                  type: "web_search",
                  max_keyword: 3,
                  force_search: false,
                  limit: 5,
                },
              ],
            },
          ],
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Xiaomi API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.xiaomimimo.com/v1/models",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/xiaomi",
    },
    {
      id: "novita-ai",
      title: "Novita",
      iconURL: "/assets/providers/novita-logo.jpg",
      apiTypes: [
        {
          type: "openai",
          endpoint: "https://api.novita.ai/openai/v1/chat/completions",
        },
      ],
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Novita API requests.",
          placeholder: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint:
        "https://api.novita.ai/openapi/v1/billing/balance/detail",
      testModelID: "novita-ai/deepseek/deepseek-v4.1-flash",
      guideURL:
        "https://docs.typingmind.com/manage-and-connect-ai-models/novita-ai",
    },
    {
      id: "sakana",
      title: "Sakana AI",
      iconURL: "/assets/providers/sakana-logo.jpg",
      apiTypes: [
        {
          type: "openai-response-api",
          endpoint: "{endpoint}",
          supportedParameters: [
            "temperature",
            "topP",
            "maxTokens",
            "contextLimit",
            {
              name: "reasoningEffort",
              keyName: "reasoning.effort",
              type: "enum",
              options: ["high", "xhigh", "max"],
            },
          ],
        },
      ],
      useTypingMindProxy: "{useTypingMindProxy}",
      settingDefinitions: [
        {
          name: "apiKey",
          label: "API Key",
          description: "API key used for Sakana AI API requests.",
          placeholder: "fish_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          type: "password",
          required: true,
        },
        {
          name: "endpoint",
          label: "Endpoint",
          description:
            "API endpoint used for Sakana AI Responses API requests.",
          type: "text",
          placeholder: "https://api.sakana.ai/v1/responses",
          defaultValue: "https://api.sakana.ai/v1/responses",
        },
        {
          name: "useTypingMindProxy",
          label: "Route requests via TypingMind Cloud",
          description:
            "Route Sakana AI requests through TypingMind. Turn this off if your custom endpoint already handles requests.",
          type: "boolean",
          defaultValue: true,
        },
      ],
      headerRows: [
        {
          key: "Authorization",
          value: "Bearer {apiKey}",
          required: true,
        },
      ],
      testAPIKeyEndpoint: "https://api.sakana.ai/v1/models",
      guideURL: "https://console.sakana.ai/get-started",
    },
  ];
}
