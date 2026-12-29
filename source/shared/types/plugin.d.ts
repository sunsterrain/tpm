import type { DateValue } from "./attachment";

export type PluginOutputType =
  | "respond_to_ai"
  | "render_markdown"
  | "render_html"
  | "cards"
  | "content_blocks";
export type PluginImplementation = "javascript" | "http" | "tm_internal" | "mcp" | "mcp_http";

/** Function description in the format OpenAI uses for tools. Other providers get a converted copy. */
export interface FunctionSpec {
  type?: "function";
  name: string;
  description?: string;
  /** JSON schema. */
  parameters?: Record<string, any>;
  strict?: boolean;
}

export interface HttpAction {
  id: string;
  name: string;
  method: string;
  url: string;
  hasHeaders?: boolean;
  requestHeaders?: string;
  hasBody?: boolean;
  requestBody?: string;
  requestBodyFormat?: string;
  hasResultTransform?: boolean;
  resultTransform?: any;
}

export interface PluginFunction {
  id: string;
  name: string;
  openaiSpec?: FunctionSpec;
  implementationType: PluginImplementation;
  outputType: PluginOutputType;
  code?: string;
  httpAction?: HttpAction;
  codeFile?: any;
  disabledToolNames?: string[];
  mcpDetails?: Record<string, any> | null;
  networkAccess?: any;
  title?: string;
}

export interface PluginSettingDefinition {
  name: string;
  label: string;
  type?: string;
  description?: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: any;
  values?: any[];
  /** Text shown for each entry of `values`. */
  valueLabels?: string[];
}

export interface Skill {
  /** Key of the skill\'s files in browser storage. */
  localBlobID?: string;
  name: string;
  description: string;
  body: string;
  license?: string;
  compatibility?: string;
  sourceURL?: string;
  metadata?: Record<string, any>;
  resourcesIndex?: any;
  sync?: any;
}

export interface DynamicContextEndpoint {
  id: string;
  name: string;
  url?: string;
  method?: string;
  source?: string;
  staticContent?: string;
  cacheRefreshPolicy?: string;
  cacheDurationHours?: number;
  enableCache?: boolean;
  hasBody?: boolean;
  hasHeaders?: boolean;
  requestBody?: string;
  requestHeaders?: string;
}

export interface Plugin {
  uuid: string;
  /** Name the plugin's settings are saved under. */
  id: string;
  title: string;
  overviewMarkdown?: string;
  emoji?: string;
  iconURL?: string;
  githubURL?: string;
  /** Older plugins hold a JSON string here. */
  userSettings?: PluginSettingDefinition[] | string | null;
  pluginFunctions?: PluginFunction[];
  authenticationType?: "AUTH_TYPE_NONE" | "AUTH_TYPE_OAUTH" | (string & {});
  oauthConfig?: {
    authorizationURL: string;
    tokenURL: string;
    scopes: string;
    contentType?: string;
    prompt?: string;
    accessType?: string;
  } | null;
  pluginType?: "PLUGIN_TYPE_SKILL" | (string & {});
  skill?: Skill;
  mcpDetails?: Record<string, any> | null;
  dynamicContextEndpoints?: DynamicContextEndpoint[];
  permissions?: string[];
  system?: boolean;
  internalPlugin?: boolean;
  isServerPlugin?: boolean;
  isOrgPlugin?: boolean;
  preInstalled?: boolean;
  turnedOnByDefault?: boolean;
  deprecated?: boolean;
  disabled?: boolean;
  createdAt?: DateValue;
  syncedAt?: DateValue | null;

  /** Plugins with a single function keep it on the plugin itself instead of in `pluginFunctions`. */
  openaiSpec?: FunctionSpec;
  implementationType?: PluginImplementation;
  outputType?: PluginOutputType;
  code?: string;
  httpAction?: HttpAction;
  deletedAt?: DateValue | null;
  deprecatedMessage?: string;
  hideUsageInUserConversation?: boolean;
  mcpHttpPlugin?: any;
  org?: any;
  oneLiner?: string;
  providerToolID?: string;
  sharedOAuthConnectionID?: string | null;
  sourceUUID?: string;
}

/** A server listed in the MCP store. */
export interface McpStoreServer {
  uuid: string;
  name: string;
  url?: string;
  iconURL?: string;
  oneLiner?: string;
  description?: string;
  author?: { name?: string; url?: string };
  support?: string;
  documentation?: string;
  privacyPolicy?: string;
  toolNames?: string[];
  approvedClientsOnly?: boolean;
  [detail: string]: any;
}
