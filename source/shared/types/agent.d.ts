import type { DateValue } from "./attachment";
import type { Message } from "./message";
import type { ModelParameters } from "./model";
import type { DynamicContextEndpoint } from "./plugin";

/** An AI agent. Older code and saved data call it a "character". Defaults are in features/agents/agentsPageHelpers.js. */
export interface Agent {
  id: string;
  title: string;
  description?: string;
  avatarURL?: string;
  instruction?: string;
  welcomeMessage?: string;
  /** Replace the general system instruction instead of adding to it. */
  overrideSystemInstruction?: boolean;
  categories?: string[];
  conversationStarters?: unknown[];
  pinned?: boolean;
  temporaryChatByDefault?: boolean;
  memoryEnabled?: boolean;

  /** Model id. */
  defaultModel?: string | null;
  isEnforceDefaultModel?: boolean;
  modelParameters?: Partial<ModelParameters>;
  isEnforceModelParameters?: boolean;
  assignedPlugins?: Record<string, unknown>;
  isEnforceAssignedPlugins?: boolean;
  speechSettings?: Record<string, unknown>;
  isEnforceSpeechSettings?: boolean;

  trainingExamples?: Array<Partial<Message>>;
  trainingFiles?: unknown[];
  trainingDataTags?: string[];
  /** The spelling is part of the saved data, so it can't be corrected here. */
  trainingDataAcessibility?: string;
  dynamicContextEndpoints?: DynamicContextEndpoint[];

  userTags?: string[];
  isExcludedForUserTags?: boolean;
  appliedLimits?: unknown[];
  sourceID?: string;
  createdAt?: DateValue;
  syncedAt?: DateValue | null;
}

/** The part of an agent that is copied onto a chat. */
export type AgentSummary = Pick<Agent, "id" | "title" | "avatarURL">;
