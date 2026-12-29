import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState, type SubmitEvent } from "react";

export const PluginsGithubImportForm = ({ onSuccess }: { onSuccess: (value: string) => void }) => {
  const { _: translate } = useLingui();
  const [githubURL, setGithubURL] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const handleSubmit = async (event: SubmitEvent<any>) => {
    event.preventDefault();
    try {
      setErrorMessage("");
      setIsImporting(true);
      const plugin = await (PluginImportAndValidation.fetchPluginFromGithub as any)(githubURL);
      onSuccess(plugin);
    } catch (error) {
      console.error(error);
      setErrorMessage(translate("Invalid plugin. Please try again."));
    } finally {
      setIsImporting(false);
    }
  };
  return (
    <form
      data-element-id="plugins-github-import-form"
      onSubmit={handleSubmit}
      className="mt-2 space-y-2"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <StyledTextInput
          data-element-id="plugin-url-input"
          name="url"
          required={true}
          pattern={PluginImportAndValidation.GITHUB_PLUGIN_REGEX.source}
          placeholder={translate("Enter the github repo URL")}
          value={githubURL}
          onChange={(event) => setGithubURL(event.target.value)}
          disabled={isImporting}
        />
        <ThemedButton
          icon={isImporting ? <LoadingSpinner className="w-4 h-4" /> : null}
          type="submit"
          disabled={isImporting}
          data-element-id="continue-import-plugin-button"
          className="shrink-0"
        >
          <Trans id="Load plugin" />
        </ThemedButton>
      </div>
      {errorMessage ? <ErrorNotice>{errorMessage}</ErrorNotice> : null}
    </form>
  );
};
