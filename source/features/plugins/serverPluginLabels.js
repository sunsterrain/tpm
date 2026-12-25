/** Plugins that run on the TypingMind server. */
export const serverPluginLabels = {
  "server_get_web_search_results/searchEngineID": {
    label: {
      source: "Search Engine ID",
      message: {
        id: "5qSvKg" /* Search Engine ID */,
      },
    },
  },
  "server_get_web_search_results/searchEngineAPIKey": {
    label: {
      source: "Search Engine API Key",
      message: {
        id: "vAkDBk" /* Search Engine API Key */,
      },
    },
  },
  "server_search_images_via_google/searchEngineID": {
    label: {
      source: "Search Engine ID",
      message: {
        id: "5qSvKg" /* Search Engine ID */,
      },
    },
  },
  "server_search_images_via_google/searchEngineAPIKey": {
    label: {
      source: "Search Engine API Key",
      message: {
        id: "vAkDBk" /* Search Engine API Key */,
      },
    },
  },
  "server_generate_image_via_dalle_3/openaikey": {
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
  "server_generate_image_via_dalle_3/resolution": {
    label: {
      source: "Resolution",
      message: {
        id: "FmN5me" /* Resolution */,
      },
    },
    description: {
      source: 'Optional, default: "1024x1024"',
      message: {
        id: "H8TH3Z" /* Optional, default: "1024x1024" */,
      },
    },
  },
  "server_generate_image_via_dalle_3/quality": {
    label: {
      source: "Quality",
      message: {
        id: "d3IqDh" /* Quality */,
      },
    },
    description: {
      source: 'Optional, default: "standard"',
      message: {
        id: "Tyuhyz" /* Optional, default: "standard" */,
      },
    },
    valueLabels: {
      standard: {
        id: "okX9Bk" /* standard */,
      },
    },
  },
  "server_search_via_perplexity/apiKey": {
    label: {
      source: "Perplexity API Key",
      message: {
        id: "dr3xWk" /* Perplexity API Key */,
      },
    },
    description: {
      source: "Get your API Key from Perplexity: https://www.perplexity.ai/settings/api",
      message: {
        id: "uSSIOk" /* Get your API Key from Perplexity: https://www.perplexity.ai/settings/api */,
      },
    },
  },
  "server_search_via_perplexity/model": {
    label: {
      source: "Model",
      message: {
        id: "scu3wk" /* Model */,
      },
    },
    description: {
      source: "All supported models here: https://docs.perplexity.ai/docs/model-cards",
      message: {
        id: "bKo8_I" /* All supported models here: https://docs.perplexity.ai/docs/model-cards */,
      },
    },
  },
  "server_search_via_perplexity/systemMessage": {
    label: {
      source: "System Message",
      message: {
        id: "-VWx5k" /* System Message */,
      },
    },
    description: {
      source: "Instruction for the search AI",
      message: {
        id: "aVCwNm" /* Instruction for the search AI */,
      },
    },
    placeholder: {
      source: "Be precise and concise",
      message: {
        id: "zIaO4u" /* Be precise and concise */,
      },
    },
  },
  "server_image_generation_via_stable_diffusion/stabilityAPIKey": {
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
  "server_image_generation_via_stable_diffusion/width": {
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
  "server_image_generation_via_stable_diffusion/height": {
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
  "server_image_generation_via_stable_diffusion_3/stabilityAPIKey": {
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
  "server_image_generation_via_stable_diffusion_3/output_format": {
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
  "server_image_generation_via_stable_diffusion_3/aspect_ratio": {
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
  "server_image_generation_via_stable_diffusion_3/model": {
    label: {
      source: "Model to use for generation",
      message: {
        id: "8leVLz" /* Model to use for generation */,
      },
    },
    description: {
      source: 'Optional, default: "sd3"',
      message: {
        id: "CpoxTs" /* Optional, default: "sd3" */,
      },
    },
  },
  "server_image_generation_via_stable_diffusion_3/negative_prompt": {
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
