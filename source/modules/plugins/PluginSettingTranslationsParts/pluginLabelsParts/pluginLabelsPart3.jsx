export function pluginLabelsPart3() {
  return {
    "server_image_generation_via_stable_diffusion/width": {
      label: {
        source: "Width of the image (min: 320, max: 1536)",
        message: {
          id: "ykZG9I",
        },
      },
      description: {
        source: "Must be specified in increments of 64. (e.g. 512, 1024)",
        message: {
          id: "7hI_B7",
        },
      },
    },
    "server_image_generation_via_stable_diffusion/height": {
      label: {
        source: "Height of the image (min: 320, max: 1536)",
        message: {
          id: "bsr62v",
        },
      },
      description: {
        source: "Must be specified in increments of 64. (e.g. 512, 1024)",
        message: {
          id: "7hI_B7",
        },
      },
    },
    "server_image_generation_via_stable_diffusion_3/stabilityAPIKey": {
      label: {
        source: "StabilityAI API Key",
        message: {
          id: "G4Hbxt",
        },
      },
      description: {
        source:
          "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
        message: {
          id: "5tjKTN",
        },
      },
    },
    "server_image_generation_via_stable_diffusion_3/output_format": {
      label: {
        source: "Format of the generated image",
        message: {
          id: "DdmzWY",
        },
      },
      description: {
        source: 'Optional, default: "png"',
        message: {
          id: "qnS7In",
        },
      },
    },
    "server_image_generation_via_stable_diffusion_3/aspect_ratio": {
      label: {
        source: "Aspect ratio of the generated image",
        message: {
          id: "vH8htI",
        },
      },
      description: {
        source: 'Optional, default: "1:1"',
        message: {
          id: "WJt0N_",
        },
      },
    },
    "server_image_generation_via_stable_diffusion_3/model": {
      label: {
        source: "Model to use for generation",
        message: {
          id: "8leVLz",
        },
      },
      description: {
        source: 'Optional, default: "sd3"',
        message: {
          id: "CpoxTs",
        },
      },
    },
    "server_image_generation_via_stable_diffusion_3/negative_prompt": {
      label: {
        source: "Negative prompt",
        message: {
          id: "gtZbpX",
        },
      },
      description: {
        source:
          "Optional, a blurb of text describing what you do not wish to see in the output image",
        message: {
          id: "D7S4Kc",
        },
      },
    },
  };
}
