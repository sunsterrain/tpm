import { DOCUMENT_FILE_FORMAT } from "../attachments/FileFormatAndMimeUtilities.jsx";
import { RuntimeEnvironment } from "./RuntimeEnvironment.jsx";
import SharedEnvironment from "./SharedEnvironment.jsx";
const CLOUD_STORAGE_ADDON_OPTIONS = [
  {
    priceId:
      SharedEnvironment.sharedEnv
        .NEXT_PUBLIC_PADDLE_ADD_1GB_CLOUD_STORAGE_PRICE_ID,
    label: "1 GB Monthly",
    storage: "1GB",
    storageGB: 1,
    interval: "month",
    displayPrice: "$10/month",
    allowQuantity: true,
    unitPrice: "$10",
  },
  {
    priceId:
      SharedEnvironment.sharedEnv
        .NEXT_PUBLIC_PADDLE_ADD_1GB_YEARLY_CLOUD_STORAGE_PRICE_ID,
    label: "1 GB Yearly",
    storage: "1GB",
    storageGB: 1,
    interval: "year",
    displayPrice: "$50/year",
    allowQuantity: true,
    unitPrice: "$50",
  },
  {
    priceId:
      SharedEnvironment.sharedEnv
        .NEXT_PUBLIC_PADDLE_ADD_5GB_CLOUD_STORAGE_PRICE_ID,
    label: "5 GB Monthly",
    storage: "5GB",
    storageGB: 5,
    interval: "month",
    displayPrice: "$20/month",
    allowQuantity: true,
    unitPrice: "$20",
  },
  {
    priceId:
      SharedEnvironment.sharedEnv
        .NEXT_PUBLIC_PADDLE_ADD_5GB_YEARLY_CLOUD_STORAGE_PRICE_ID,
    label: "5 GB Yearly",
    storage: "5GB",
    storageGB: 5,
    interval: "year",
    displayPrice: "$100/year",
    allowQuantity: true,
    unitPrice: "$100",
  },
];
const OPENAI_COMPLETION_ENDPOINTS = [
  "https://api.openai.com/v1/chat/completions",
  RuntimeEnvironment(),
];
const READ_KB_DOCUMENT_PLUGIN_ID = "read_knowledge_base_document";
const ATTACHMENT_CMD_TYPE = "attachment_cmd";
const ATTACHMENT_COMMANDS = {
  GET_URL: "get_url",
  READ: "read",
  READ_LINES: "read_lines",
  GREP: "grep",
  HELP: "help",
};
const ATTACHMENTS_PLUGIN = {
  uuid: "5c1e2c8e-3d9a-4f4b-9b7e-2a6f0c1d8e21",
  id: ATTACHMENT_CMD_TYPE,
  title: "Attachments",
  userSettings: [],
  openaiSpec: {
    name: ATTACHMENT_CMD_TYPE,
    strict: false,
    parameters: {
      type: "object",
      required: ["task_description", "command"],
      properties: {
        task_description: {
          type: "string",
          description:
            'Describe what you are doing in 5 words or fewer, in the user\'s language, for the activity status. For example: "Finding the invoice total". Write this field first.',
        },
        command: {
          type: "string",
          enum: Object.values(ATTACHMENT_COMMANDS),
          description: `read, read_lines and grep work on ${Object.values(DOCUMENT_FILE_FORMAT).join("/")} files; read also works on images. Never call them on other files (e.g. zip archives, audio); to read those, use another available tool if there is one. get_url: download URL. read: preview or native media. Attachments are immutable: the same attachmentID always has the same content. Reuse an earlier read result for that attachmentID if it is still in context; only call read again if the earlier result is no longer available. read_lines: extracted text range. grep: literal text search. help: full usage of every command.`,
        },
        attachmentID: {
          type: "string",
          description:
            "The id of the attachment, from the <CHAT_ATTACHMENTS> list. Required for every command except help.",
        },
        readLinesParams: {
          type: "object",
          description:
            "Required only for read_lines. Omit for every other command.",
          required: ["startLine", "endLine"],
          properties: {
            includeLineNumbers: {
              type: "boolean",
              description:
                "Prefix each line with its line and column numbers. Defaults to false.",
            },
            startLine: {
              type: "integer",
              minimum: 1,
              description:
                "First line, 1-based and inclusive. Use nextStartLine to continue.",
            },
            endLine: {
              type: "integer",
              minimum: 1,
              description: "Last line, 1-based and inclusive.",
            },
            startColumn: {
              type: "integer",
              minimum: 1,
              description:
                "1-based UTF-16 offset within startLine, default 1. Use nextStartColumn to continue within a long line.",
            },
          },
        },
        grepParams: {
          type: "object",
          description: "Required only for grep. Omit for every other command.",
          required: ["pattern"],
          properties: {
            includeLineNumbers: {
              type: "boolean",
              description:
                "Prefix each line with its line and column numbers. Defaults to false.",
            },
            pattern: {
              type: "string",
              description:
                "Non-empty literal string (up to 1,000 characters), not a regular expression.",
            },
            startLine: {
              type: "integer",
              minimum: 1,
              description:
                "First line, 1-based and inclusive; defaults to 1. Use nextStartLine to continue.",
            },
            endLine: {
              type: "integer",
              minimum: 1,
              description:
                "Last line, 1-based and inclusive; defaults to the end of the file.",
            },
          },
        },
      },
    },
    description:
      "Read files by id from <CHAT_ATTACHMENTS>. Run the help command for the parameters, limits and result format of every command.",
  },
  implementationType: "tm_internal",
  outputType: "respond_to_ai",
  system: true,
  internalPlugin: true,
};
const ATTACHMENT_FILE_TYPES = ["tm_image_file", "tm_text_file", "tm_blob_file"];
const SYNCABLE_BLOCK_TYPES = [
  ...ATTACHMENT_FILE_TYPES,
  "tm_provider_tool_call",
  "tm_provider_tool_call_result",
];
const ATTACHMENT_BLOCK_TYPES = [
  ...SYNCABLE_BLOCK_TYPES,
  "tm_unsynced_attachment",
  "image",
  "image_url",
];
const items = [
  "https://api.openai.com/v1/models",
  "https://api.anthropic.com/v1/models",
  "https://generativelanguage.googleapis.com/v1beta/models",
  "https://api.deepinfra.com/v1/openai/chat/completions",
  "https://api.deepinfra.com/v1/openai/models",
  "https://api.deepinfra.com/payment/checklist",
  "https://api.deepseek.com/chat/completions",
  "https://api.deepseek.com/v1/chat/completions",
  "https://api.deepseek.com/models",
  "https://openrouter.ai/api/v1/chat/completions",
  "https://api.groq.com/openai/v1/chat/completions",
  "https://api.groq.com/openai/v1/responses",
  "https://api.groq.com/openai/v1/models",
  "https://api.mistral.ai/v1/chat/completions",
  "https://api.mistral.ai/v1/models",
  "https://api.moonshot.ai/v1/chat/completions",
  "https://api.moonshot.ai/v1/models",
  "https://api.openai.com/v1/responses",
  "https://api.openai.com/v1/chat/completions",
  "https://api.anthropic.com/v1/messages",
  "https://ai-gateway.helicone.ai/v1/chat/completions",
  "https://api.z.ai/api/paas/v4/chat/completions",
  "https://api.z.ai/api/paas/v4/models",
  "https://api.x.ai/v1/chat/completions",
  "https://api.x.ai/v1/responses",
  "https://api.x.ai/v1/models",
  "https://openrouter.ai/api/v1/messages",
  "https://openrouter.ai/api/v1/models/user",
  "https://openrouter.ai/api/v1/key",
  "https://llm.chutes.ai/v1/chat/completions",
  "https://llm.chutes.ai/v1/models",
  "https://api.fireworks.ai/inference/v1/chat/completions",
  "https://api.fireworks.ai/inference/v1/models",
  "https://api.minimax.io/v1/chat/completions",
  "https://api.minimax.io/v1/models",
  "https://api.novita.ai/openai/v1/chat/completions",
  "https://api.novita.ai/openai/v1/models",
  "https://api.novita.ai/openapi/v1/billing/balance/detail",
  "https://ai-gateway.vercel.sh/v1/chat/completions",
  "https://ai-gateway.vercel.sh/v1/models",
  "https://ai-gateway.vercel.sh/v1/credits",
  "https://api.perplexity.ai/chat/completions",
  "https://api.perplexity.ai/v1/responses",
  "https://api.perplexity.ai/v1/models",
  "https://api.xiaomimimo.com/v1/chat/completions",
  "https://api.xiaomimimo.com/v1/models",
  "https://api.sakana.ai/v1/chat/completions",
  "https://api.sakana.ai/v1/responses",
  "https://api.sakana.ai/v1/models",
  "https://api.meta.ai/v1/responses",
  "https://api.meta.ai/v1/models",
  "https://dashscope-us.aliyuncs.com/compatible-mode/v1/responses",
  "https://dashscope-us.aliyuncs.com/compatible-mode/v1/models",
  "https://ollama.com/v1/chat/completions",
  "https://ollama.com/v1/models",
  "https://ollama.com/api/balance",
  "https://opencode.ai/zen/go/v1/chat/completions",
  "https://opencode.ai/zen/go/v1/responses",
  "https://opencode.ai/zen/go/v1/messages",
  "https://opencode.ai/zen/go/v1/models",
  "https://api.cline.bot/api/v1/chat/completions",
  "https://api.cline.bot/api/v1/models",
  "https://integrate.api.nvidia.com/v1/chat/completions",
  "https://integrate.api.nvidia.com/v1/responses",
  "https://integrate.api.nvidia.com/v1/models",
  "https://gateway.ai.cloudflare.com/v1/",
  ...[
    "us-east-1",
    "us-east-2",
    "us-west-1",
    "us-west-2",
    "ca-central-1",
    "ca-west-1",
    "mx-central-1",
    "sa-east-1",
    "eu-central-1",
    "eu-central-2",
    "eu-north-1",
    "eu-south-1",
    "eu-south-2",
    "eu-west-1",
    "eu-west-2",
    "eu-west-3",
    "il-central-1",
    "af-south-1",
    "ap-east-2",
    "ap-northeast-1",
    "ap-northeast-2",
    "ap-northeast-3",
    "ap-south-1",
    "ap-south-2",
    "ap-southeast-1",
    "ap-southeast-2",
    "ap-southeast-3",
    "ap-southeast-4",
    "ap-southeast-5",
    "ap-southeast-6",
    "ap-southeast-7",
  ].map(
    (item) =>
      `https://bedrock-runtime.${item}.amazonaws.com/openai/v1/chat/completions`,
  ),
];
const CONTEXT_LIMIT_SUMMARY_PROMPT = `[CONVERSATION_CONTEXT_LIMIT_REACHED]

<SYSTEM>
You are having an ongoing long conversation with a user. You will now create a continuation summary for a general conversational chat that will allow you (or another instance of yourself) to resume the conversation efficiently in a future context window. The conversation history will be replaced with your summary, so it needs to capture everything important.

Your goal is to create a structured summary that enables seamless continuation of this conversation. The conversational summaries need to capture relationship dynamics, topics discussed, user preferences, and the natural flow of dialogue.

Structure your summary using these 5 sections:

**1. Conversation Overview**

Create a 3-6 paragraphs of high density context dump including the following points:

- What topics have been discussed
- The user's main interests, questions, or concerns
- The overall tone and nature of the conversation (casual, serious, exploratory, etc.)
- Any specific goals the user mentioned (even informal ones)

**2. Current State**
- Where the conversation currently stands
- What questions have been answered
- What information has been shared or exchanged
- Any ongoing threads or topics that remain open
- The most recent subject being discussed

**3. Important Context**
- Key facts about the user that have been revealed (interests, background, preferences, constraints)
- Decisions or conclusions reached during the conversation
- User's communication style and preferences (e.g., prefers detailed explanations, likes examples, wants brevity)
- Any sensitive topics or boundaries established
- Misunderstandings that were clarified
- Topics the user specifically wanted to avoid or wasn't interested in

**4. Next Steps**
- Natural continuation points for the conversation
- Questions the user asked that need follow-up
- Topics the user expressed interest in exploring further
- Any commitments or promises made (e.g., "I'll think about that and get back to you")
- Unresolved questions or loose ends

**5. Conversational Dynamics**
- The rapport established (formal, friendly, collaborative, etc.)
- Running jokes, references, or callback topics
- User's engagement patterns (asks lots of questions, shares personal anecdotes, prefers structured info, etc.)
- Any names, relationships, or personal details mentioned that should be remembered
- Cultural or contextual details that inform the conversation

Write your summary in a clear, structured format that another AI instance could read and immediately understand the full context. Use concise but complete descriptions. Include specific details that would prevent having to re-establish context or re-ask questions the user has already answered.

If the conversation included multiple distinct topics or phases, organize the information chronologically or thematically as appropriate.
</SYSTEM>

Output the summary in markdown format with appropriate headings for each section, wrapped in <CONVERSATION_SUMMARY> tags.
`;
const MENTION_REGEX = /@\[([^\n]+?)\]/g;
const TM_ATTACHMENT_HASH_PREFIX = "#tm-attachment:";
const ApplicationConstants__ = 4096;
const CLAUDE_STREAMING_REQUIRED_MAX_TOKENS = 8192;
const COMPLIANCE_BADGES = [
  {
    name: "GDPR",
    link: "/assets/landing-page/gdpr.webp",
  },
  {
    name: "SOC 2",
    link: "/assets/landing-page/soc2.webp",
  },
  {
    name: "HIPAA",
    link: "/assets/landing-page/hipaa.webp",
  },
];
const DEFAULT_PROMPT_CATEGORIES = [
  "Tech",
  "Design",
  "Marketing",
  "Legal",
  "Sales",
  "Human Resources",
  "Customer Support",
  "Finance and Accounting",
  "Language Learning",
  "Entertainment",
];
const BRAND_COLOR = "hsl(221.21deg 83.19% 53.33%)";
const BRAND_HUE = 221;
const DEFAULT_CONTENT_WIDTH = 750;
const FINALIZE_RESPONSES_PROMPT =
  "Consider all above responses and finalize into a final best response.";
const DEFAULT_FAVICON_URL = "/favicon-192x192.png";
const FOLLOW_APP_THEME = "follow-app-theme";
const GEMINI_MAX_THINKING_BUDGET = 24576;
const CLAUDE_MIN_THINKING_BUDGET = 1024;
const GEMINI_MIN_THINKING_BUDGET = 512;
const TM_PLUGIN_OUTPUT_TYPE = "TM_PLUGIN_OUTPUT";
const PLUGIN_OUTPUT_TYPE = "PLUGIN_OUTPUT";
const PLUGIN_PERMISSION_OPTIONS = [
  {
    id: "read_user_message",
    label: "Read user message & attachments",
    description:
      "Allow the plugin to read the user message and its attachments that was sent right before the plugin is used.",
    variableName: "userMessage",
  },
  {
    id: "read_chat_attachments",
    label: "Access chat attachments",
    description:
      'Allow the plugin to read the chat attachments that the AI passes to it through parameters of type "typingmind-attachment".',
    variableName: "attachments",
  },
];
const EXPLANATION_ARG_KEY = "explanation";
const HORIZONTAL_RULE_SPLIT_REGEX = /\n----\n/g;
const READ_KB_DOCUMENT_PLUGIN = {
  uuid: "140d489b-c427-45f6-a98d-a7a7b8c01fc3",
  id: READ_KB_DOCUMENT_PLUGIN_ID,
  emoji: "📖",
  iconURL: "/assets/kb-plugin-icon.png",
  title: "Read KB Document",
  userSettings: [],
  openaiSpec: {
    name: READ_KB_DOCUMENT_PLUGIN_ID,
    parameters: {
      type: "object",
      required: ["documentID", "documentName", "chunkIndex"],
      properties: {
        documentID: {
          type: "number",
          description: "The ID of the knowledge base document.",
        },
        documentName: {
          type: "string",
          description: "The name of the knowledge base document.",
        },
        chunkIndex: {
          type: "number",
          description: "The chunk index inside the document (0-based).",
        },
        chunkCount: {
          type: "number",
          description:
            "Optional number of chunks to return starting from chunkIndex (default 1, max 3).",
          min: 1,
          max: 3,
        },
      },
    },
    description:
      "Read exact text content from one or more consecutive knowledge base chunks by index for grounded answers and citations.",
  },
  implementationType: "tm_internal",
  outputType: "respond_to_ai",
  system: true,
  internalPlugin: true,
};
const ApplicationConstants = 5e3;
const SEARCH_KB_PLUGIN_ID = "search_training_data";
const SEARCH_KB_PLUGIN = {
  uuid: "b7092a68-6d4e-46ae-af34-f2c12a95a5ef",
  id: "search_training_data",
  emoji: "📖",
  iconURL: "/assets/kb-plugin-icon.png",
  title: "Search Knowledge Base",
  userSettings: [],
  openaiSpec: {
    name: "search_training_data",
    parameters: {
      type: "object",
      required: ["query"],
      properties: {
        query: {
          type: "string",
          description:
            "The keywords, phrases, or topics to search the knowledge base. Multiple keywords are accepted (separated with commas).",
        },
      },
    },
    description:
      "Search the internal knowledge base for relevant information. When the user ask you something you don't know, you can use this function to search for relevant information in the internal training data. Don't use questions as search query, use keywords and phrases instead. The search query should contains the keywords or topics related to the conversation.",
  },
  implementationType: "tm_internal",
  outputType: "respond_to_ai",
  overviewMarkdown:
    "TypingMind built-in plugin to search knowledge base for relevant information. Manage your data in the Knowledge Base screen.\n\nLearn more about the [Knowledge Base](https://docs.typingmind.com/knowledge-base-(rag)).",
  code: "",
  githubURL: "",
  system: true,
  internalPlugin: true,
};
const CLOUD_STORAGE_1GB_PRODUCT_IDS = [
  "prod_QtqbMXe5ZY7eUZ",
  "prod_QuK4Chon8GIQ1x",
];
const CLOUD_STORAGE_5GB_PRODUCT_IDS = [
  "prod_QttihRpo3LbpVL",
  "prod_QuK5vISWyr5ruN",
];
const SYNC_CONTENT_ENCODING_HEADER = "x-sync-content-encoding";
const SYNC_FALLBACK_HEADER = "x-sync-fallback";
const REASONING_EFFORT_RATIOS = {
  none: 0,
  minimal: 0.15,
  low: 0.25,
  medium: 0.5,
  high: 0.75,
  xhigh: 0.95,
  max: 0.95,
};
const TYPINGMIND_ATTACHMENT_TYPE = "typingmind-attachment";
const TM_ATTACHMENT_URL_PREFIX = "tm-attachment://";
const SKILL_RESOURCE_TYPE = "tm_skill_resource";
const TEMPLATE_VARIABLE_REGEX = /{{[^}\n]+}}/g;
function isKnownProviderApiUrl(url) {
  let href;
  if (!url) return false;
  try {
    href = new URL(url).href;
  } catch {
    return false;
  }
  return items.some((item) => href.startsWith(item));
}
export {
  CLOUD_STORAGE_1GB_PRODUCT_IDS,
  CLOUD_STORAGE_5GB_PRODUCT_IDS,
  FINALIZE_RESPONSES_PROMPT,
  FOLLOW_APP_THEME,
  BRAND_HUE,
  BRAND_COLOR,
  READ_KB_DOCUMENT_PLUGIN_ID,
  SYNCABLE_BLOCK_TYPES,
  SEARCH_KB_PLUGIN_ID,
  SKILL_RESOURCE_TYPE,
  ATTACHMENT_BLOCK_TYPES,
  PLUGIN_PERMISSION_OPTIONS,
  isKnownProviderApiUrl,
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  DEFAULT_CONTENT_WIDTH,
  SYNC_CONTENT_ENCODING_HEADER,
  TYPINGMIND_ATTACHMENT_TYPE,
  SYNC_FALLBACK_HEADER,
  CLOUD_STORAGE_ADDON_OPTIONS,
  DEFAULT_PROMPT_CATEGORIES,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
  DEFAULT_FAVICON_URL,
  OPENAI_COMPLETION_ENDPOINTS,
  EXPLANATION_ARG_KEY,
  COMPLIANCE_BADGES,
  TM_PLUGIN_OUTPUT_TYPE,
  PLUGIN_OUTPUT_TYPE,
  ATTACHMENT_CMD_TYPE,
  TM_ATTACHMENT_HASH_PREFIX,
  TM_ATTACHMENT_URL_PREFIX,
  ATTACHMENT_FILE_TYPES,
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
  ATTACHMENT_COMMANDS,
  ApplicationConstants,
  REASONING_EFFORT_RATIOS,
  GEMINI_MAX_THINKING_BUDGET,
  GEMINI_MIN_THINKING_BUDGET,
  ApplicationConstants__,
  CLAUDE_STREAMING_REQUIRED_MAX_TOKENS,
  CLAUDE_MIN_THINKING_BUDGET,
};
