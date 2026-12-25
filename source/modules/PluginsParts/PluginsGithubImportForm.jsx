import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import "../Plugins.jsx";
import { ErrorNotice } from "../components/ui/ErrorNotice.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
export const PluginsGithubImportForm = ({ onSuccess }) => {
  const { _ } = useLingui();
  const [githubURL, setGithubURL] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setErrorMessage("");
      setIsDisabled(true);
      const plugin =
        await PluginImportAndValidation.fetchPluginFromGithub(githubURL);
      onSuccess(plugin);
    } catch (error) {
      console.error(error);
      setErrorMessage(
        _({
          id: "e6Mc3R" /* Invalid plugin. Please try again. */,
        }),
      );
    } finally {
      setIsDisabled(false);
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
          disabled={isDisabled}
        />
        <ThemedButton
          type="submit"
          disabled={isDisabled}
          data-element-id="continue-import-plugin-button"
          noShrink
        >
          {isDisabled ? <LoadingSpinner className="w-4 h-4" /> : null}
          <span>
            <Trans id="KhmHXQ" /* Load plugin */ />
          </span>
        </ThemedButton>
      </Column>
      {errorMessage ? <ErrorNotice>{errorMessage}</ErrorNotice> : null}
    </Stack>
  );
};
