import type { ContentPart, DateValue } from "./attachment";
import type { Message } from "./message";
import type { ModelParameters } from "./model";
import type { DynamicContextEndpoint } from "./plugin";

/** An AI agent. Older code and saved data call it a "character". Defaults are in features/agents/agentsPageHelpers.ts. */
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
  conversationStarters?: any[];
  pinned?: boolean;
  temporaryChatByDefault?: boolean;
  memoryEnabled?: boolean;

  /** Model id. */
  defaultModel?: string | null;
  isEnforceDefaultModel?: boolean;
  modelParameters?: Partial<ModelParameters>;
  isEnforceModelParameters?: boolean;
  assignedPlugins?: Record<string, any>;
  isEnforceAssignedPlugins?: boolean;
  speechSettings?: Record<string, any>;
  isEnforceSpeechSettings?: boolean;

  trainingExamples?: Array<Partial<Message>>;
  trainingFiles?: ContentPart[];
  trainingDataTags?: string[];
  /** The spelling is part of the saved data, so it can't be corrected here. */
  trainingDataAcessibility?: string;
  dynamicContextEndpoints?: DynamicContextEndpoint[];

  userTags?: string[];
  isExcludedForUserTags?: boolean;
  appliedLimits?: any[];
  sourceID?: string;
  createdAt?: DateValue;
  syncedAt?: DateValue | null;
  deletedAt?: any;
  iconUrl?: string;
  name?: string;
  premium?: boolean;
  type?: string;
}

/** The part of an agent that is copied onto a chat. */
export type AgentSummary = Pick<Agent, "id" | "title" | "avatarURL">;
