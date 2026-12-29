import type { ContentPart, DateValue } from "./attachment";
import type { Model } from "./model";
import type { RequestUsage, TokenUsage } from "./usage";

export type MessageRole = "user" | "assistant" | "system" | "tool" | "function";

export interface ToolCall {
  id: string;
  type?: "function";
  index?: number;
  /** `arguments` is a JSON string and can be incomplete while the reply is streaming. */
  function: { name: string; arguments: string };
  pluginUUID?: string;
  pluginFunctionID?: string;
  /** Gemini signature that has to be sent back with the result. */
  thoughtSignature?: string;
  annotations?: any;
}

/** What a plugin returned, and how to show it. */
export interface PluginResponse {
  type?:
    | "respond_to_ai"
    | "render_markdown"
    | "render_html"
    | "markdown"
    | "html"
    | "cards"
    | (string & {});
  data?: {
    content?: ContentPart[];
    cards?: Array<{ metadata?: ContentPart["metadata"] }>;
  } & Record<string, any>;
  files?: ContentPart[];
  options?: Record<string, any>;
  inputParams?: Record<string, any>;
}

/** An earlier version of a question and everything that followed it, kept when a message is edited or regenerated. */
export interface MessageThread {
  messages: Message[];
  createdAt: DateValue;
  userMessageContent: Message["content"];
  userMessageOutputSettings?: Record<string, any> | null;
}

/** One model's branch in a message that was sent to several models. */
export interface ModelBranch {
  id: string;
  /** Model id. */
  model: string;
  messages: Message[];
  combined?: boolean;
  error?: any;
  finalizePrompt?: string;
  modelInfo?: Model;
  tokenUsage?: TokenUsage;
}

export interface Message {
  uuid: string;
  role: MessageRole;
  content?: string | ContentPart[] | null;
  /**
   * Special messages. "tm_multi_responses" holds one branch per model in `responses`, and
   * "clear-context" marks the point after which earlier messages are no longer sent.
   */
  type?: "tm_multi_responses" | "clear-context" | "tool-response" | "attachment" | (string & {});
  createdAt?: DateValue;
  updatedAt?: DateValue;
  format?: "markdown" | "html" | "error" | (string & {});
  isPinned?: boolean;
  /** The agent that wrote the reply, when it isn't the chat's own agent. */
  inlineCharacterInfo?: { id: string; title: string };
  outputSettings?: Record<string, any> | null;

  tool_calls?: ToolCall[];
  /** Older OpenAI format with a single call. */
  function_call?: ToolCall["function"];
  /** On `role: "tool"` messages: the call this answers. */
  tool_call_id?: string;
  name?: string;
  pluginUUID?: string;
  pluginResponse?: PluginResponse;

  responses?: ModelBranch[];
  primaryResponseID?: string | null;
  threads?: MessageThread[];

  /** Files the message needs that aren't part of its visible content. */
  metaBlobs?: ContentPart[];
  metadata?: Record<string, any>;
  reasoning_content?: string;
  reasoning_details?: any[];
  citations?: any[];
  annotations?: any[];
  groundingMetadata?: Record<string, any>;
  webSearch?: { calls?: any[] };
  appliedContextSummary?: { summarizedMessagesCount?: number; [key: string]: any };
  contextClearedAt?: DateValue | null;
  finish?: string;
  stop_reason?: string;
  usage?: RequestUsage;
  [key: string]: any;
}

/** The new list of messages, or a function that makes it from the current list. */
export type MessagesUpdate = Message[] | ((messages: Message[]) => Message[]);
