export function pluginLabelsPart2() {
  return {
    "image_generation_via_stable_diffusion_3/output_format": {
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
    "image_generation_via_stable_diffusion_3/aspect_ratio": {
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
    "image_generation_via_stable_diffusion_3/model": {
      label: {
        source: "Model to use for generation",
        message: {
          id: "8leVLz",
        },
      },
      description: {
        source: 'Optional, default: "sd3-large"',
        message: {
          id: "odsAQc",
        },
      },
    },
    "image_generation_via_stable_diffusion_3/negative_prompt": {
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
    "search_images_via_google/searchEngineID": {
      label: {
        source: "Search Engine ID",
        message: {
          id: "5qSvKg",
        },
      },
    },
    "search_images_via_google/searchEngineAPIKey": {
      label: {
        source: "Search Engine API Key",
        message: {
          id: "vAkDBk",
        },
      },
    },
    "fetch_market_news_sentiment/alphaVantageAPIKey": {
      label: {
        source: "Alpha Vantage API Key",
        message: {
          id: "MsLrVf",
        },
      },
    },
    "query_training_data/searchServiceName": {
      label: {
        source: "Search Service Name",
        message: {
          id: "6oQv5G",
        },
      },
      description: {
        source:
          'Find this in the "Azure AI Services" section in the Azure portal.',
        message: {
          id: "q3DLBQ",
        },
      },
    },
    "query_training_data/indexName": {
      label: {
        source: "Index Name",
        message: {
          id: "XyDlLX",
        },
      },
      description: {
        source:
          'Find this in "Search managements" → "Indexes" page in the Azure portal.',
        message: {
          id: "moC0UH",
        },
      },
    },
    "query_training_data/queryKey": {
      label: {
        source: "Query Key",
        message: {
          id: "8q_kts",
        },
      },
      description: {
        source: 'Find this in "Settings" → "Keys" page in the Azure portal.',
        message: {
          id: "_lDtFx",
        },
      },
    },
    "query_training_data/apiVersion": {
      label: {
        source: "API Version",
        message: {
          id: "8XeFzA",
        },
      },
      description: {
        source:
          "Find the latest API version here: https://learn.microsoft.com/en-us/rest/api/searchservice/search-service-api-versions",
        message: {
          id: "skbiVS",
        },
      },
    },
    "get_google_calendar_events/maxResults": {
      label: {
        source: "Max Results",
        message: {
          id: "ZW3iuS",
        },
      },
      description: {
        source:
          "Number of events to return from the Google Calendar API (default: 10)",
        message: {
          id: "FEuWIz",
        },
      },
    },
    "send_message_to_slack_channel_with_webhook/slackWebhookUrl": {
      label: {
        source: "Slack Webhook URL",
        message: {
          id: "8qgYLl",
        },
      },
      description: {
        source:
          "Follow the steps to get your Slack Webhook URL at https://api.slack.com/messaging/webhooks.",
        message: {
          id: "anrXoW",
        },
      },
    },
    "get_web_page_content_scraped_by_firecrawl/firecrawlApiKey": {
      label: {
        source: "Firecrawl API Key",
        message: {
          id: "NFCgeT",
        },
      },
      description: {
        source:
          "Enter your Firecrawl API key. You can create one at https://www.firecrawl.dev/app/api-keys",
        message: {
          id: "ci00f2",
        },
      },
    },
    "get_web_page_content_scraped_by_firecrawl/onlyMainContent": {
      label: {
        source: "Only Main Content",
        message: {
          id: "1YiX6e",
        },
      },
      description: {
        source:
          "Indicates whether to scrape only the main content. Optional, default value is true.",
        message: {
          id: "DNzB3J",
        },
      },
    },
    "get_web_page_content_scraped_by_firecrawl/responseFormat": {
      label: {
        source: "Response Format",
        message: {
          id: "WMdA7Y",
        },
      },
      description: {
        source:
          "Specifies the format of the response from Firecrawl. Optional, default value is markdown.",
        message: {
          id: "B-tPOd",
        },
      },
    },
    "send_email_with_zapier/webhookURL": {
      label: {
        source: "Webhook URL (Required)",
        message: {
          id: "SY9DRs",
        },
      },
      description: {
        source: "The Zapier webhook URL to which the email data will be sent",
        message: {
          id: "3SPoBR",
        },
      },
    },
    "openai_file_search/apiKey": {
      label: {
        source: "API Key",
        message: {
          id: "yRnk5W",
        },
      },
      description: {
        source:
          "Get your API key from https://platform.openai.com/account/api-keys",
        message: {
          id: "4vYyxV",
        },
      },
    },
    "openai_file_search/vector_store_id": {
      label: {
        source: "Vector Store ID",
        message: {
          id: "okU5MQ",
        },
      },
      description: {
        source:
          'Find the vector store ID in "Dashboard" → "Storage" → "Vector stores". This vector store must be associated with the API Key you\'re using.',
        message: {
          id: "hgMKHh",
        },
      },
    },
    "openai_file_search/model": {
      label: {
        source: "Model",
        message: {
          id: "scu3wk",
        },
      },
      description: {
        source: "The AI model to use. Defaults to 'gpt-4o'.",
        message: {
          id: "XTWLh7",
        },
      },
    },
    "openai_file_search/max_num_results": {
      label: {
        source: "Max Results",
        message: {
          id: "ZW3iuS",
        },
      },
      description: {
        source:
          "The maximum number of search results to return. Defaults to 3.",
        message: {
          id: "_F3Csx",
        },
      },
    },
    "search_web/serpAPIKey": {
      label: {
        source: "Serp API Key",
        message: {
          id: "ughSFr",
        },
      },
      description: {
        source:
          "Enter your Serp API Key here, if you don't have one, sign up from serpapi.com",
        message: {
          id: "25g5oH",
        },
      },
    },
    "extract_info_from_web_page/firecrawlAPIKey": {
      label: {
        source: "Firecrawl API Key",
        message: {
          id: "NFCgeT",
        },
      },
      description: {
        source:
          "Enter your Firecrawl API key. You can create one at https://www.firecrawl.dev/app/api-keys",
        message: {
          id: "ci00f2",
        },
      },
    },
    "server_get_web_search_results/searchEngineID": {
      label: {
        source: "Search Engine ID",
        message: {
          id: "5qSvKg",
        },
      },
    },
    "server_get_web_search_results/searchEngineAPIKey": {
      label: {
        source: "Search Engine API Key",
        message: {
          id: "vAkDBk",
        },
      },
    },
    "server_search_images_via_google/searchEngineID": {
      label: {
        source: "Search Engine ID",
        message: {
          id: "5qSvKg",
        },
      },
    },
    "server_search_images_via_google/searchEngineAPIKey": {
      label: {
        source: "Search Engine API Key",
        message: {
          id: "vAkDBk",
        },
      },
    },
    "server_generate_image_via_dalle_3/openaikey": {
      label: {
        source: "OpenAI API Key (Required)",
        message: {
          id: "yEm2zr",
        },
      },
      description: {
        source:
          "The images will be generated using this OpenAI API. Get your API key from https://platform.openai.com/account/api-keys",
        message: {
          id: "ugG-tZ",
        },
      },
    },
    "server_generate_image_via_dalle_3/resolution": {
      label: {
        source: "Resolution",
        message: {
          id: "FmN5me",
        },
      },
      description: {
        source: 'Optional, default: "1024x1024"',
        message: {
          id: "H8TH3Z",
        },
      },
    },
    "server_generate_image_via_dalle_3/quality": {
      label: {
        source: "Quality",
        message: {
          id: "d3IqDh",
        },
      },
      description: {
        source: 'Optional, default: "standard"',
        message: {
          id: "Tyuhyz",
        },
      },
      valueLabels: {
        standard: {
          id: "okX9Bk",
        },
      },
    },
    "server_search_via_perplexity/apiKey": {
      label: {
        source: "Perplexity API Key",
        message: {
          id: "dr3xWk",
        },
      },
      description: {
        source:
          "Get your API Key from Perplexity: https://www.perplexity.ai/settings/api",
        message: {
          id: "uSSIOk",
        },
      },
    },
    "server_search_via_perplexity/model": {
      label: {
        source: "Model",
        message: {
          id: "scu3wk",
        },
      },
      description: {
        source:
          "All supported models here: https://docs.perplexity.ai/docs/model-cards",
        message: {
          id: "bKo8_I",
        },
      },
    },
    "server_search_via_perplexity/systemMessage": {
      label: {
        source: "System Message",
        message: {
          id: "-VWx5k",
        },
      },
      description: {
        source: "Instruction for the search AI",
        message: {
          id: "aVCwNm",
        },
      },
      placeholder: {
        source: "Be precise and concise",
        message: {
          id: "zIaO4u",
        },
      },
    },
    "server_image_generation_via_stable_diffusion/stabilityAPIKey": {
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
  };
}
