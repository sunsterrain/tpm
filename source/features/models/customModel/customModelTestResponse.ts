/** What the test of a custom model found out. `true` means the model supports the feature. */
export interface CustomModelTestResponse {
  result?: {
    features?: Record<string, boolean | undefined>;
    providerTools?: Record<string, boolean | undefined>;
    supportedParameters?: Record<string, boolean | undefined>;
  } | null;
}
