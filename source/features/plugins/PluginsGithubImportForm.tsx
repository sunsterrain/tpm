import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { SubmitEvent } from "react";

export const PluginsGithubImportForm = ({ onSuccess }: { onSuccess: (value: string) => void }) => {
  const { _ } = useLingui();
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
      setErrorMessage(
        _({
          id: "e6Mc3R" /* Invalid plugin. Please try again. */,
        }),
      );
    } finally {
      setIsImporting(false);
    }
  };
  return (
    <Stack
      as="form"
      data-element-id="plugins-github-import-form"
      onSubmit={handleSubmit}
      mt="2"
      space="2"
    >
      <Column responsiveRow alignSm="center" gap="2">
        <StyledTextInput
          data-element-id="plugin-url-input"
          name="url"
          required={true}
          pattern={PluginImportAndValidation.GITHUB_PLUGIN_REGEX.source}
          placeholder={_({
            id: "c6C22d" /* Enter the github repo URL */,
          })}
          value={githubURL}
          onChange={(event) => setGithubURL(event.target.value)}
          disabled={isImporting}
        />
        <ThemedButton
          icon={isImporting ? <LoadingSpinner className="w-4 h-4" /> : null}
          type="submit"
          disabled={isImporting}
          data-element-id="continue-import-plugin-button"
          noShrink
        >
          <Trans id="KhmHXQ" /* Load plugin */ />
        </ThemedButton>
      </Column>
      {errorMessage ? <ErrorNotice>{errorMessage}</ErrorNotice> : null}
    </Stack>
  );
};
