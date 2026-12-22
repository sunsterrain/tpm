export function pluginLabelsPart3() {
  return {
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
        source:
          "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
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
}
