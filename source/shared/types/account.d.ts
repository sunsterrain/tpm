import type { Agent } from "./agent";
import type { DateValue } from "./attachment";
import type { Chat } from "./chat";
import type { CustomModel } from "./model";
import type { Plugin } from "./plugin";

/** A limit such as "50 messages per day". */
export interface UsageLimitRule {
  id: string;
  /** What is counted: "messages", "cost" or "tokens". */
  limitBy: string;
  quantity: number;
  timeUnit: string;
  timeValue: number;
  /** Present once the limit has been checked. */
  used: number;
  percentage: number;
  resetAt?: DateValue;
  limitCheckIn?: string;
}

/** Settings of a team or self-hosted server, as sent with the page. */
export interface HostConfig {
  orgID?: string;
  name: string;
  brand?: string;
  tagline?: string;
  logoURL?: string;
  orgURL?: string | null;
  subdomain?: string | null;
  /** The server is run by TypingMind for a team. */
  managed?: boolean;
  hosted?: boolean;
  firstParty?: boolean;
  orgActive?: boolean;
  displayBrand: string;
  loginRequired?: boolean;
  requireLicenseKey?: boolean;
  allowGuests?: boolean;
  allowUserAPIKey?: boolean;
  allowLoginWithEmail?: boolean;
  publicModeAllowLogin?: boolean;
  hasElevenLabsAPIKey?: boolean;
  hasGroqAPIKey?: boolean;
  hasAzureWhisperAPIKey?: boolean;
  useDefaultModelSettings?: boolean;
  currentUserCanStartTrial?: boolean;
  freeMessagesRemaining?: number;
  mfaRequirement?: Record<string, any> | null;
  externalAuthConfig?: Record<string, any> | null;
  externalAuthError?: any;
  oauthConnections?: any;
  licenseServerConfig?: Record<string, any> | null;
  licenseToken?: string;
  customPricingEmbedURL?: string | null;
  currentUser?: any;
  botAvatarURL?: string;
  sidebarColorHue?: number;
  themeSettings?: Record<string, any> | null;
  chatFeatures?: Record<string, any> | null;
  links?: any;
  plugins?: Plugin[];
  systemCharacters?: Agent[];
  systemPrompts?: any[];
  metadata?: Record<string, any> | null;
  [key: string]: any;
}

/** A license token after its signature has been checked. */
export interface LicensePayload {
  payload: any;
  [key: string]: any;
}

/** The account that chats are synced to. */
export interface CloudUser {
  id: string;
  email?: string;
  /** Set for members of a team. */
  orgID?: string | null;
  externalUserID?: string | null;
  [key: string]: any;
}

/** Usage of the synced storage. */
export interface SyncStats {
  lastSyncAt?: DateValue;
  lastSyncBySections?: Record<string, any>;
  isPaid?: boolean;
  limitUsageBytes: number;
  totalUsageBytes: number;
  totalKBUsageBytes: number;
  storageBreakdown?: Record<string, any>;
  apis?: any;
  [key: string]: any;
}

/** A chat folder, which can be nested and can carry its own chat settings. */
export interface Folder {
  id: string;
  title: string;
  parentID?: string | null;
  settings?: Record<string, any> | null;
  depth?: number;
  childrenCount?: number;
  children?: Folder[];
  syncedAt?: DateValue | null;
  deletedAt?: DateValue | null;
  [key: string]: any;
}

/** A saved prompt from the prompt library. */
export interface Prompt {
  id: string;
  title: string;
  description?: string;
  prompt?: string;
  tags?: string[];
  isOrgPrompt?: boolean;
  favoritedAt?: DateValue | null;
  [key: string]: any;
}

/** Limits that are managed together and can be given to agents or user groups. */
export interface LimitGroup {
  id: string;
  name: string;
  rules: UsageLimitRule[];
  tempID?: string;
}

/** A limit group (or one rule) given to an agent or a set of users. */
export interface AssignedLimit {
  id: string;
  limitGroupID?: string | null;
  appliedRule?: any;
  userTags?: string[];
  [key: string]: any;
}

/** A group of users inside an organisation. */
export interface UserGroup {
  id: string;
  title: string;
}

/** Who the user is, as told to the AI. A user can keep several. */
export interface UserProfile {
  id: string;
  name?: string;
  picURL?: string;
  information?: string;
  customInstruction?: string;
  providerSettings?: Record<string, any>;
  [key: string]: any;
}

/** A fact the AI remembers, for everyone, one agent or one project. */
export interface Memory {
  id: string;
  scope: "global" | "agent" | "project" | (string & {});
  entityID?: string | null;
  detail: string;
  updatedAt?: DateValue;
  syncedAt?: DateValue | null;
  [key: string]: any;
}

/** A file kept in the user's cloud storage. */
export interface CloudFile {
  id: string;
  url: string;
  size: number;
  contentType?: string;
  contentDisposition?: string;
  chatTitle?: string;
  data?: { title?: string; name?: string; [key: string]: any };
  deletedAt?: DateValue | null;
  syncedAt?: DateValue | null;
  expiredAt?: DateValue | null;
  [key: string]: any;
}

/** A passkey the user can sign in with. */
export interface Passkey {
  id: string;
  name: string;
  createdAt: DateValue;
  lastUsedAt?: DateValue | null;
  canSignIn?: boolean;
  usableHere?: boolean;
  domain?: string;
}

/** A chat or agent the user made public through a link. */
export interface SharedLink {
  id: string;
  title?: string;
  createdAt: DateValue;
  [key: string]: any;
}

/** What inviting friends brought in so far. */
export interface Referral {
  link: string;
  friendsPurchased: number;
  totalGBEarned: number;
  recentReferrals: any[];
}

/** The content of a backup file, before it is written to storage. */
export interface ImportedData {
  chats: Chat[];
  userPrompts: Prompt[];
  userCharacters: Agent[];
  installedPlugins: Plugin[];
  customModels: CustomModel[];
  folders: Folder[];
  userProfiles: UserProfile[];
  [key: string]: any;
}

/** An error the server explains in its reply. */
export interface ServerErrorData {
  userMessage?: string;
  errorCode?: string;
  error?: any;
  [key: string]: any;
}
