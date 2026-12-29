import type { Agent } from "./agent";
import type { DateValue } from "./attachment";

/** A limit such as "50 messages per day". */
export interface UsageLimitRule {
  id: string;
  /** What is counted: "messages", "cost" or "tokens". */
  limitBy?: any;
  quantity?: any;
  timeUnit?: any;
  timeValue?: any;
  /** Present once the limit has been checked. */
  used?: any;
  percentage?: any;
  resetAt?: any;
  limitCheckIn?: any;
}

/** Settings of a team or self-hosted server, as sent with the page. */
export interface HostConfig {
  orgID?: any;
  name?: any;
  brand?: any;
  tagline?: any;
  logoURL?: any;
  orgURL?: any;
  subdomain?: any;
  /** The server is run by TypingMind for a team. */
  managed?: boolean;
  hosted?: boolean;
  firstParty?: boolean;
  orgActive?: boolean;
  displayBrand?: any;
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
  freeMessagesRemaining?: any;
  mfaRequirement?: any;
  externalAuthConfig?: any;
  externalAuthError?: any;
  oauthConnections?: any;
  licenseServerConfig?: any;
  licenseToken?: any;
  customPricingEmbedURL?: any;
  currentUser?: any;
  botAvatarURL?: any;
  sidebarColorHue?: any;
  themeSettings?: any;
  chatFeatures?: any;
  links?: any;
  plugins?: any[];
  systemCharacters?: Agent[];
  systemPrompts?: any[];
  metadata?: any;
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
  email?: any;
  /** Set for members of a team. */
  orgID?: any;
  externalUserID?: any;
  [key: string]: any;
}

/** Usage of the synced storage. */
export interface SyncStats {
  lastSyncAt?: DateValue | any;
  lastSyncBySections?: Record<string, any>;
  isPaid?: boolean;
  limitUsageBytes?: any;
  totalUsageBytes?: any;
  totalKBUsageBytes?: any;
  storageBreakdown?: Record<string, any>;
  apis?: any;
  [key: string]: any;
}

/** A chat folder, which can be nested and can carry its own chat settings. */
export interface Folder {
  id: string;
  title?: any;
  parentID?: any;
  settings?: any;
  depth?: any;
  childrenCount?: any;
  children?: any[];
  syncedAt?: any;
  deletedAt?: any;
  [key: string]: any;
}

/** A saved prompt from the prompt library. */
export interface Prompt {
  id: string;
  title?: any;
  description?: any;
  prompt?: any;
  tags?: any;
  isOrgPrompt?: boolean;
  favoritedAt?: any;
  [key: string]: any;
}
