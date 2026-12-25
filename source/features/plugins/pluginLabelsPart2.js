export function pluginLabelsPart2() {
  return {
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
    "search_images_via_google/searchEngineID": {
      label: {
        source: "Search Engine ID",
        message: {
          id: "5qSvKg" /* Search Engine ID */,
        },
      },
    },
    "search_images_via_google/searchEngineAPIKey": {
      label: {
        source: "Search Engine API Key",
        message: {
          id: "vAkDBk" /* Search Engine API Key */,
        },
      },
    },
    "fetch_market_news_sentiment/alphaVantageAPIKey": {
      label: {
        source: "Alpha Vantage API Key",
        message: {
          id: "MsLrVf" /* Alpha Vantage API Key */,
        },
      },
    },
    "query_training_data/searchServiceName": {
      label: {
        source: "Search Service Name",
        message: {
          id: "6oQv5G" /* Search Service Name */,
        },
      },
      description: {
        source:
          'Find this in the "Azure AI Services" section in the Azure portal.',
        message: {
          id: "q3DLBQ" /* Find this in the "Azure AI Services" section in the Azure portal. */,
        },
      },
    },
    "query_training_data/indexName": {
      label: {
        source: "Index Name",
        message: {
          id: "XyDlLX" /* Index Name */,
        },
      },
      description: {
        source:
          'Find this in "Search managements" → "Indexes" page in the Azure portal.',
        message: {
          id: "moC0UH" /* Find this in "Search managements" → "Indexes" page in the Azure portal. */,
        },
      },
    },
    "query_training_data/queryKey": {
      label: {
        source: "Query Key",
        message: {
          id: "8q_kts" /* Query Key */,
        },
      },
      description: {
        source: 'Find this in "Settings" → "Keys" page in the Azure portal.',
        message: {
          id: "_lDtFx" /* Find this in "Settings" → "Keys" page in the Azure portal. */,
        },
      },
    },
    "query_training_data/apiVersion": {
      label: {
        source: "API Version",
        message: {
          id: "8XeFzA" /* API Version */,
        },
      },
      description: {
        source:
          "Find the latest API version here: https://learn.microsoft.com/en-us/rest/api/searchservice/search-service-api-versions",
        message: {
          id: "skbiVS" /* Find the latest API version here: https://learn.microsoft.com/en-us/rest/api/searchservice... */,
        },
      },
    },
    "get_google_calendar_events/maxResults": {
      label: {
        source: "Max Results",
        message: {
          id: "ZW3iuS" /* Max Results */,
        },
      },
      description: {
        source:
          "Number of events to return from the Google Calendar API (default: 10)",
        message: {
          id: "FEuWIz" /* Number of events to return from the Google Calendar API (default: 10) */,
        },
      },
    },
    "send_message_to_slack_channel_with_webhook/slackWebhookUrl": {
      label: {
        source: "Slack Webhook URL",
        message: {
          id: "8qgYLl" /* Slack Webhook URL */,
        },
      },
      description: {
        source:
          "Follow the steps to get your Slack Webhook URL at https://api.slack.com/messaging/webhooks.",
        message: {
          id: "anrXoW" /* Follow the steps to get your Slack Webhook URL at https://api.slack.com/messaging/webhooks... */,
        },
      },
    },
    "get_web_page_content_scraped_by_firecrawl/firecrawlApiKey": {
      label: {
        source: "Firecrawl API Key",
        message: {
          id: "NFCgeT" /* Firecrawl API Key */,
        },
      },
      description: {
        source:
          "Enter your Firecrawl API key. You can create one at https://www.firecrawl.dev/app/api-keys",
        message: {
          id: "ci00f2" /* Enter your Firecrawl API key. You can create one at https://www.firecrawl.dev/app/api-keys */,
        },
      },
    },
    "get_web_page_content_scraped_by_firecrawl/onlyMainContent": {
      label: {
        source: "Only Main Content",
        message: {
          id: "1YiX6e" /* Only Main Content */,
        },
      },
      description: {
        source:
          "Indicates whether to scrape only the main content. Optional, default value is true.",
        message: {
          id: "DNzB3J" /* Indicates whether to scrape only the main content. Optional, default value is true. */,
        },
      },
    },
    "get_web_page_content_scraped_by_firecrawl/responseFormat": {
      label: {
        source: "Response Format",
        message: {
          id: "WMdA7Y" /* Response Format */,
        },
      },
      description: {
        source:
          "Specifies the format of the response from Firecrawl. Optional, default value is markdown.",
        message: {
          id: "B-tPOd" /* Specifies the format of the response from Firecrawl. Optional, default value is markdown. */,
        },
      },
    },
    "send_email_with_zapier/webhookURL": {
      label: {
        source: "Webhook URL (Required)",
        message: {
          id: "SY9DRs" /* Webhook URL (Required) */,
        },
      },
      description: {
        source: "The Zapier webhook URL to which the email data will be sent",
        message: {
          id: "3SPoBR" /* The Zapier webhook URL to which the email data will be sent */,
        },
      },
    },
    "openai_file_search/apiKey": {
      label: {
        source: "API Key",
        message: {
          id: "yRnk5W" /* API Key */,
        },
      },
      description: {
        source:
          "Get your API key from https://platform.openai.com/account/api-keys",
        message: {
          id: "4vYyxV" /* Get your API key from https://platform.openai.com/account/api-keys */,
        },
      },
    },
    "openai_file_search/vector_store_id": {
      label: {
        source: "Vector Store ID",
        message: {
          id: "okU5MQ" /* Vector Store ID */,
        },
      },
      description: {
        source:
          'Find the vector store ID in "Dashboard" → "Storage" → "Vector stores". This vector store must be associated with the API Key you\'re using.',
        message: {
          id: "hgMKHh" /* Find the vector store ID in "Dashboard" → "Storage" → "Vector stores". This vector store m... */,
        },
      },
    },
    "openai_file_search/model": {
      label: {
        source: "Model",
        message: {
          id: "scu3wk" /* Model */,
        },
      },
      description: {
        source: "The AI model to use. Defaults to 'gpt-4o'.",
        message: {
          id: "XTWLh7" /* The AI model to use. Defaults to 'gpt-4o'. */,
        },
      },
    },
    "openai_file_search/max_num_results": {
      label: {
        source: "Max Results",
        message: {
          id: "ZW3iuS" /* Max Results */,
        },
      },
      description: {
        source:
          "The maximum number of search results to return. Defaults to 3.",
        message: {
          id: "_F3Csx" /* The maximum number of search results to return. Defaults to 3. */,
        },
      },
    },
    "search_web/serpAPIKey": {
      label: {
        source: "Serp API Key",
        message: {
          id: "ughSFr" /* Serp API Key */,
        },
      },
      description: {
        source:
          "Enter your Serp API Key here, if you don't have one, sign up from serpapi.com",
        message: {
          id: "25g5oH" /* Enter your Serp API Key here, if you don't have one, sign up from serpapi.com */,
        },
      },
    },
    "extract_info_from_web_page/firecrawlAPIKey": {
      label: {
        source: "Firecrawl API Key",
        message: {
          id: "NFCgeT" /* Firecrawl API Key */,
        },
      },
      description: {
        source:
          "Enter your Firecrawl API key. You can create one at https://www.firecrawl.dev/app/api-keys",
        message: {
          id: "ci00f2" /* Enter your Firecrawl API key. You can create one at https://www.firecrawl.dev/app/api-keys */,
        },
      },
    },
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
        source:
          "Get your API Key from Perplexity: https://www.perplexity.ai/settings/api",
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
        source:
          "All supported models here: https://docs.perplexity.ai/docs/model-cards",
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
        source:
          "Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys",
        message: {
          id: "5tjKTN" /* Get your free API Key from StabilityAI: https://platform.stability.ai/account/keys */,
        },
      },
    },
  };
}
