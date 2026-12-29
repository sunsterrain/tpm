import type {
  BodyRow,
  HeaderRow,
  ModelApiType,
  SupportedParameter,
  ModelParameterName,
} from "./model";

export interface ProviderApi {
  type: ModelApiType;
  /** Can contain setting names in braces, filled in from the user's provider settings. */
  endpoint: string;
  supportedParameters?: Array<ModelParameterName | SupportedParameter>;
  providerToolDefinitions?: any;
}

/** One field on a provider's settings form. */
export interface ProviderSettingDefinition {
  name: string;
  label: string;
  type: "password" | "text" | "boolean";
  placeholder?: string;
  description?: string;
  required?: boolean;
  defaultValue?: string | boolean;
}

export interface Provider {
  id: string;
  title: string;
  iconURL: string;
  guideURL: string;
  apiTypes: ProviderApi[];
  settingDefinitions: ProviderSettingDefinition[];
  headerRows: HeaderRow[];
  bodyRows?: BodyRow[];
  testAPIKeyEndpoint?: string;
  testModelID?: string;
  useTypingMindProxy?: string;
  /** Shipped with the app, as opposed to added by the user. */
  system?: boolean;
}
