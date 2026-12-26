/** Settings of the image plugins, and of the two search plugins listed among them. */
export const imagePluginLabels = {
  "68584c72-fea2-4c1b-b52f-95cd399ebbb6/serpAPIKey": {
    label: {
      source: "Serp API Key",
      message: {
        id: "ughSFr" /* Serp API Key */,
      },
    },
    description: {
      source:
        "Serp API is used for the Web Search tool. Sign up from serpapi.com to get an API key.",
      message: {
        id: "UUBsqZ" /* Serp API is used for the Web Search tool. Sign up from serpapi.com to get an API key. */,
      },
    },
  },
  "68584c72-fea2-4c1b-b52f-95cd399ebbb6/firecrawlApiKey": {
    label: {
      source: "Firecrawl API Key",
      message: {
        id: "NFCgeT" /* Firecrawl API Key */,
      },
    },
    description: {
      source:
        "Firecrawl API is used for the Read Web Page tool. Get your API key at https://www.firecrawl.dev/app/api-keys",
      message: {
        id: "osvxGU" /* Firecrawl API is used for the Read Web Page tool. Get your API key at https://www.firecraw... */,
      },
    },
  },
  "68584c72-fea2-4c1b-b52f-95cd399ebbb6/researchMode": {
    label: {
      source: "Research Mode",
      message: {
        id: "jaCtXp" /* Research Mode */,
      },
    },
    description: {
      source:
        'Select "Comprehensive mode" if you prefer to have more accurate result (consume more tokens). Default: "Lightweight mode".',
      message: {
        id: "ihtw-S" /* Select "Comprehensive mode" if you prefer to have more accurate result (consume more token... */,
      },
    },
    valueLabels: {
      "Lightweight mode": {
        id: "QaqY0M" /* Lightweight mode */,
      },
      "Comprehensive mode": {
        id: "-a8AyY" /* Comprehensive mode */,
      },
      "Dynamic mode": {
        id: "u9qO-t" /* Dynamic mode */,
      },
    },
  },
  "gpt_image_2_5/openaikey": {
    label: {
      source: "OpenAI API Key (Required)",
      message: {
        id: "yEm2zr" /* OpenAI API Key (Required) */,
      },
    },
    description: {
      source:
        "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
      message: {
        id: "ugG-tZ" /* The images will be generated using this OpenAI API. Get your API key from https://platform... */,
      },
    },
  },
  "gpt_image_2_5/model": {
    label: {
      source: "Model",
      message: {
        id: "scu3wk" /* Model */,
      },
    },
    description: {
      source: 'Optional, default: "gpt-image-2.6-flare"',
      message: {
        id: "m4nqWG" /* Optional, default: "gpt-image-2.6-flare" */,
      },
    },
  },
  "gpt_image_2_5/resolution": {
    label: {
      source: "Resolution",
      message: {
        id: "FmN5me" /* Resolution */,
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: "wmaesL" /* Optional, default: "auto" */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
    },
  },
  "gpt_image_2_5/quality": {
    label: {
      source: "Quality",
      message: {
        id: "d3IqDh" /* Quality */,
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: "wmaesL" /* Optional, default: "auto" */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
      low: {
        id: "XmuGDE" /* low */,
      },
      medium: {
        id: "c5dsJx" /* medium */,
      },
      high: {
        id: "pD5dba" /* high */,
      },
    },
  },
  "gpt_image_2_5/svg_model": {
    label: {
      source: "SVG Model",
      message: {
        id: "kmKnjI" /* SVG Model */,
      },
    },
    description: {
      source:
        "Optional model ID used to author SVG output, separate from the image model. Leave blank when SVG model selection is disabled for your account.",
      message: {
        id: "5p-hNa" /* Optional model ID used to author SVG output, separate from the image model. Leave blank wh... */,
      },
    },
    placeholder: {
      source: "SVG-authoring model ID",
      message: {
        id: "WIIBA1" /* SVG-authoring model ID */,
      },
    },
  },
  "gemini_nano_banana_2_1/geminikey": {
    label: {
      source: "Gemini API Key (Required)",
      message: {
        id: "-ZwI6C" /* Gemini API Key (Required) */,
      },
    },
    description: {
      source: "Get an API key from Google AI Studio.",
      message: {
        id: "j4g2dV" /* Get an API key from Google AI Studio. */,
      },
    },
  },
  "gemini_nano_banana_2_1/aspectRatio": {
    label: {
      source: "Aspect ratio",
      message: {
        id: "iKM2jY" /* Aspect ratio */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
    },
  },
  "gemini_nano_banana_2_1/imageSize": {
    label: {
      source: "Image size",
      message: {
        id: "8J92vb" /* Image size */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
    },
  },
  "gemini_nano_banana_2_1/thinkingLevel": {
    label: {
      source: "Thinking level",
      message: {
        id: "TBEboO" /* Thinking level */,
      },
    },
    description: {
      source: "Controls Gemini reasoning effort and latency.",
      message: {
        id: "9HvMGa" /* Controls Gemini reasoning effort and latency. */,
      },
    },
    valueLabels: {
      minimal: {
        id: "-Sxb24" /* minimal */,
      },
      medium: {
        id: "c5dsJx" /* medium */,
      },
      high: {
        id: "pD5dba" /* high */,
      },
    },
  },
  "gemini_nano_banana_pro/geminikey": {
    label: {
      source: "Gemini API Key (Required)",
      message: {
        id: "-ZwI6C" /* Gemini API Key (Required) */,
      },
    },
    description: {
      source: "Get an API key from Google AI Studio.",
      message: {
        id: "j4g2dV" /* Get an API key from Google AI Studio. */,
      },
    },
  },
  "gemini_nano_banana_pro/aspectRatio": {
    label: {
      source: "Aspect ratio",
      message: {
        id: "iKM2jY" /* Aspect ratio */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
    },
  },
  "gemini_nano_banana_pro/imageSize": {
    label: {
      source: "Image size",
      message: {
        id: "8J92vb" /* Image size */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
    },
  },
  "gpt_image_editor/openaikey": {
    label: {
      source: "OpenAI API Key (Required)",
      message: {
        id: "yEm2zr" /* OpenAI API Key (Required) */,
      },
    },
    description: {
      source:
        "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
      message: {
        id: "ugG-tZ" /* The images will be generated using this OpenAI API. Get your API key from https://platform... */,
      },
    },
  },
  "gpt_image_editor/model": {
    label: {
      source: "Model",
      message: {
        id: "scu3wk" /* Model */,
      },
    },
    description: {
      source: 'Optional, default: "gpt-image-2.5-flare"',
      message: {
        id: "nYe_0U" /* Optional, default: "gpt-image-2.5-flare" */,
      },
    },
  },
  "gpt_image_editor/resolution": {
    label: {
      source: "Resolution",
      message: {
        id: "FmN5me" /* Resolution */,
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: "wmaesL" /* Optional, default: "auto" */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
    },
  },
  "gpt_image_editor/quality": {
    label: {
      source: "Quality",
      message: {
        id: "d3IqDh" /* Quality */,
      },
    },
    description: {
      source: 'Optional, default: "auto"',
      message: {
        id: "wmaesL" /* Optional, default: "auto" */,
      },
    },
    valueLabels: {
      auto: {
        id: "VS9ghV" /* auto */,
      },
      high: {
        id: "pD5dba" /* high */,
      },
      medium: {
        id: "c5dsJx" /* medium */,
      },
      low: {
        id: "XmuGDE" /* low */,
      },
    },
  },
  "search_via_perplexity/apiKey": {
    label: {
      source: "Perplexity API Key",
      message: {
        id: "dr3xWk" /* Perplexity API Key */,
      },
    },
    description: {
      source: "Get your API Key from Perplexity: https://console.perplexity.ai/",
      message: {
        id: "wMp1F9" /* Get your API Key from Perplexity: https://console.perplexity.ai/ */,
      },
    },
  },
  "search_via_perplexity/model": {
    label: {
      source: "Model",
      message: {
        id: "scu3wk" /* Model */,
      },
    },
    description: {
      source: 'Optional, default: "perplexity/sonar"',
      message: {
        id: "IbX8o-" /* Optional, default: "perplexity/sonar" */,
      },
    },
  },
  "search_via_perplexity/systemMessage": {
    label: {
      source: "System Message",
      message: {
        id: "-VWx5k" /* System Message */,
      },
    },
    description: {
      source: 'Optional, default: "Be precise and concise"',
      message: {
        id: "NJVc8_" /* Optional, default: "Be precise and concise" */,
      },
    },
  },
  "search_via_perplexity/maxResults": {
    label: {
      source: "Max Results",
      message: {
        id: "ZW3iuS" /* Max Results */,
      },
    },
    description: {
      source: "Optional, default: 10 (max 50)",
      message: {
        id: "ib51vX" /* Optional, default: 10 (max 50) */,
      },
    },
  },
  "image_generation_via_stable_diffusion/stabilityAPIKey": {
    label: {
      source: "StabilityAI API Key",
      message: {
        id: "G4Hbxt" /* StabilityAI API Key */,
      },
    },
    description: {
      source: "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
      message: {
        id: "5tjKTN" /* Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys */,
      },
    },
  },
  "image_generation_via_stable_diffusion/width": {
    label: {
      source: "Width of the image (min: 320, max: 1536)",
      message: {
        id: "ykZG9I" /* Width of the image (min: 320, max: 1536) */,
      },
    },
    description: {
      source: "Must be specified in increments of 64. (e.g. 512, 1024)",
      message: {
        id: "7hI_B7" /* Must be specified in increments of 64. (e.g. 512, 1024) */,
      },
    },
  },
  "image_generation_via_stable_diffusion/height": {
    label: {
      source: "Height of the image (min: 320, max: 1536)",
      message: {
        id: "bsr62v" /* Height of the image (min: 320, max: 1536) */,
      },
    },
    description: {
      source: "Must be specified in increments of 64. (e.g. 512, 1024)",
      message: {
        id: "7hI_B7" /* Must be specified in increments of 64. (e.g. 512, 1024) */,
      },
    },
  },
  "image_generation_via_stable_diffusion_3/stabilityAPIKey": {
    label: {
      source: "StabilityAI API Key",
      message: {
        id: "G4Hbxt" /* StabilityAI API Key */,
      },
    },
    description: {
      source: "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
      message: {
        id: "5tjKTN" /* Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys */,
      },
    },
  },
  "image_generation_via_stable_diffusion_3/output_format": {
    label: {
      source: "Format of the generated image",
      message: {
        id: "DdmzWY" /* Format of the generated image */,
      },
    },
    description: {
      source: 'Optional, default: "png"',
      message: {
        id: "qnS7In" /* Optional, default: "png" */,
      },
    },
  },
  "image_generation_via_stable_diffusion_3/aspect_ratio": {
    label: {
      source: "Aspect ratio of the generated image",
      message: {
        id: "vH8htI" /* Aspect ratio of the generated image */,
      },
    },
    description: {
      source: 'Optional, default: "1:1"',
      message: {
        id: "WJt0N_" /* Optional, default: "1:1" */,
      },
    },
  },
  "image_generation_via_stable_diffusion_3/model": {
    label: {
      source: "Model to use for generation",
      message: {
        id: "8leVLz" /* Model to use for generation */,
      },
    },
    description: {
      source: 'Optional, default: "sd3-large"',
      message: {
        id: "odsAQc" /* Optional, default: "sd3-large" */,
      },
    },
  },
  "image_generation_via_stable_diffusion_3/negative_prompt": {
    label: {
      source: "Negative prompt",
      message: {
        id: "gtZbpX" /* Negative prompt */,
      },
    },
    description: {
      source:
        "Optional, a blurb of text describing what you do not wish to see in the output image",
      message: {
        id: "D7S4Kc" /* Optional, a blurb of text describing what you do not wish to see in the output image */,
      },
    },
  },
};
