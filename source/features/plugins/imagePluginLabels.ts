/** Settings of the image plugins, and of the two search plugins listed among them. */
export const imagePluginLabels = {
  "68584c72-fea2-4c1b-b52f-95cd399ebbb6/serpAPIKey": {
    label: {
      source: "Serp API Key",
      message: {
        id: "Serp API Key",
      },
    },
    description: {
      source:
        "Serp API is used for the Web Search tool. Sign up from serpapi.com to get an API key.",
      message: {
        id: "Serp API is used for the Web Search tool. Sign up from serpapi.com to get an API key.",
      },
    },
  },
  "68584c72-fea2-4c1b-b52f-95cd399ebbb6/firecrawlApiKey": {
    label: {
      source: "Firecrawl API Key",
      message: {
        id: "Firecrawl API Key",
      },
    },
    description: {
      source:
        "Firecrawl API is used for the Read Web Page tool. Get your API key at https://www.firecrawl.dev/app/api-keys",
      message: {
        id: "Firecrawl API is used for the Read Web Page tool. Get your API key at https://www.firecrawl.dev/app/api-keys",
      },
    },
  },
  "68584c72-fea2-4c1b-b52f-95cd399ebbb6/researchMode": {
    label: {
      source: "Research Mode",
      message: {
        id: "Research Mode",
      },
    },
    description: {
      source:
        'Select "Comprehensive mode" if you prefer to have more accurate result (consume more tokens). Default: "Lightweight mode".',
      message: {
        id: 'Select "Comprehensive mode" if you prefer to have more accurate result (consume more tokens). Default: "Lightweight mode".',
      },
    },
    valueLabels: {
      "Lightweight mode": {
        id: "Lightweight mode",
      },
      "Comprehensive mode": {
        id: "Comprehensive mode",
      },
      "Dynamic mode": {
        id: "Dynamic mode",
      },
    },
  },
  "gpt_image_2_5/openaikey": {
    label: {
      source: "OpenAI API Key (Required)",
      message: {
        id: "OpenAI API Key (Required)",
      },
    },
    description: {
      source:
        "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
      message: {
        id: "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
      },
    },
  },
  "gpt_image_2_5/model": {
    label: {
      source: "Model",
      message: {
        id: "Model",
      },
    },
    description: {
      source: 'Optional, default: "gpt-image-2.6-flare"',
      message: {
        id: 'Optional, default: "gpt-image-2.6-flare"',
      },
    },
  },
  "gpt_image_2_5/resolution": {
    label: {
      source: "Resolution",
      message: {
        id: "Resolution",
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: 'Optional, default: "auto"',
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
    },
  },
  "gpt_image_2_5/quality": {
    label: {
      source: "Quality",
      message: {
        id: "Quality",
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: 'Optional, default: "auto"',
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
      low: {
        id: "low",
      },
      medium: {
        id: "medium",
      },
      high: {
        id: "high",
      },
    },
  },
  "gpt_image_2_5/svg_model": {
    label: {
      source: "SVG Model",
      message: {
        id: "SVG Model",
      },
    },
    description: {
      source:
        "Optional model ID used to author SVG output, separate from the image model. Leave blank when SVG model selection is disabled for your account.",
      message: {
        id: "Optional model ID used to author SVG output, separate from the image model. Leave blank when SVG model selection is disabled for your account.",
      },
    },
    placeholder: {
      source: "SVG-authoring model ID",
      message: {
        id: "SVG-authoring model ID",
      },
    },
  },
  "gemini_nano_banana_2_1/geminikey": {
    label: {
      source: "Gemini API Key (Required)",
      message: {
        id: "Gemini API Key (Required)",
      },
    },
    description: {
      source: "Get an API key from Google AI Studio.",
      message: {
        id: "Get an API key from Google AI Studio.",
      },
    },
  },
  "gemini_nano_banana_2_1/aspectRatio": {
    label: {
      source: "Aspect ratio",
      message: {
        id: "Aspect ratio",
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
    },
  },
  "gemini_nano_banana_2_1/imageSize": {
    label: {
      source: "Image size",
      message: {
        id: "Image size",
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
    },
  },
  "gemini_nano_banana_2_1/thinkingLevel": {
    label: {
      source: "Thinking level",
      message: {
        id: "Thinking level",
      },
    },
    description: {
      source: "Controls Gemini reasoning effort and latency.",
      message: {
        id: "Controls Gemini reasoning effort and latency.",
      },
    },
    valueLabels: {
      minimal: {
        id: "minimal",
      },
      medium: {
        id: "medium",
      },
      high: {
        id: "high",
      },
    },
  },
  "gemini_nano_banana_pro/geminikey": {
    label: {
      source: "Gemini API Key (Required)",
      message: {
        id: "Gemini API Key (Required)",
      },
    },
    description: {
      source: "Get an API key from Google AI Studio.",
      message: {
        id: "Get an API key from Google AI Studio.",
      },
    },
  },
  "gemini_nano_banana_pro/aspectRatio": {
    label: {
      source: "Aspect ratio",
      message: {
        id: "Aspect ratio",
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
    },
  },
  "gemini_nano_banana_pro/imageSize": {
    label: {
      source: "Image size",
      message: {
        id: "Image size",
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
    },
  },
  "gpt_image_editor/openaikey": {
    label: {
      source: "OpenAI API Key (Required)",
      message: {
        id: "OpenAI API Key (Required)",
      },
    },
    description: {
      source:
        "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
      message: {
        id: "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
      },
    },
  },
  "gpt_image_editor/model": {
    label: {
      source: "Model",
      message: {
        id: "Model",
      },
    },
    description: {
      source: 'Optional, default: "gpt-image-2.5-flare"',
      message: {
        id: 'Optional, default: "gpt-image-2.5-flare"',
      },
    },
  },
  "gpt_image_editor/resolution": {
    label: {
      source: "Resolution",
      message: {
        id: "Resolution",
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: 'Optional, default: "auto"',
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
    },
  },
  "gpt_image_editor/quality": {
    label: {
      source: "Quality",
      message: {
        id: "Quality",
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: 'Optional, default: "auto"',
      },
    },
    valueLabels: {
      auto: {
        id: "auto",
      },
      high: {
        id: "high",
      },
      medium: {
        id: "medium",
      },
      low: {
        id: "low",
      },
    },
  },
  "search_via_perplexity/apiKey": {
    label: {
      source: "Perplexity API Key",
      message: {
        id: "Perplexity API Key",
      },
    },
    description: {
      source: "Get your API Key from Perplexity: https://console.perplexity.ai/",
      message: {
        id: "Get your API Key from Perplexity: https://console.perplexity.ai/",
      },
    },
  },
  "search_via_perplexity/model": {
    label: {
      source: "Model",
      message: {
        id: "Model",
      },
    },
    description: {
      source: 'Optional, default: "perplexity/sonar"',
      message: {
        id: 'Optional, default: "perplexity/sonar"',
      },
    },
  },
  "search_via_perplexity/systemMessage": {
    label: {
      source: "System Message",
      message: {
        id: "System Message",
      },
    },
    description: {
      source: 'Optional, default: "Be precise and concise"',
      message: {
        id: 'Optional, default: "Be precise and concise"',
      },
    },
  },
  "search_via_perplexity/maxResults": {
    label: {
      source: "Max Results",
      message: {
        id: "Max Results",
      },
    },
    description: {
      source: "Optional, default: 10 (max 50)",
      message: {
        id: "Optional, default: 10 (max 50)",
      },
    },
  },
  "image_generation_via_stable_diffusion/stabilityAPIKey": {
    label: {
      source: "StabilityAI API Key",
      message: {
        id: "StabilityAI API Key",
      },
    },
    description: {
      source: "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
      message: {
        id: "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
      },
    },
  },
  "image_generation_via_stable_diffusion/width": {
    label: {
      source: "Width of the image (min: 320, max: 1536)",
      message: {
        id: "Width of the image (min: 320, max: 1536)",
      },
    },
    description: {
      source: "Must be specified in increments of 64. (e.g. 512, 1024)",
      message: {
        id: "Must be specified in increments of 64. (e.g. 512, 1024)",
      },
    },
  },
  "image_generation_via_stable_diffusion/height": {
    label: {
      source: "Height of the image (min: 320, max: 1536)",
      message: {
        id: "Height of the image (min: 320, max: 1536)",
      },
    },
    description: {
      source: "Must be specified in increments of 64. (e.g. 512, 1024)",
      message: {
        id: "Must be specified in increments of 64. (e.g. 512, 1024)",
      },
    },
  },
  "image_generation_via_stable_diffusion_3/stabilityAPIKey": {
    label: {
      source: "StabilityAI API Key",
      message: {
        id: "StabilityAI API Key",
      },
    },
    description: {
      source: "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
      message: {
        id: "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
      },
    },
  },
  "image_generation_via_stable_diffusion_3/output_format": {
    label: {
      source: "Format of the generated image",
      message: {
        id: "Format of the generated image",
      },
    },
    description: {
      source: 'Optional, default: "png"',
      message: {
        id: 'Optional, default: "png"',
      },
    },
  },
  "image_generation_via_stable_diffusion_3/aspect_ratio": {
    label: {
      source: "Aspect ratio of the generated image",
      message: {
        id: "Aspect ratio of the generated image",
      },
    },
    description: {
      source: 'Optional, default: "1:1"',
      message: {
        id: 'Optional, default: "1:1"',
      },
    },
  },
  "image_generation_via_stable_diffusion_3/model": {
    label: {
      source: "Model to use for generation",
      message: {
        id: "Model to use for generation",
      },
    },
    description: {
      source: 'Optional, default: "sd3-large"',
      message: {
        id: 'Optional, default: "sd3-large"',
      },
    },
  },
  "image_generation_via_stable_diffusion_3/negative_prompt": {
    label: {
      source: "Negative prompt",
      message: {
        id: "Negative prompt",
      },
    },
    description: {
      source:
        "Optional, a blurb of text describing what you do not wish to see in the output image",
      message: {
        id: "Optional, a blurb of text describing what you do not wish to see in the output image",
      },
    },
  },
};
