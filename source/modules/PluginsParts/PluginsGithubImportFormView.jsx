import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import "../Plugins.jsx";
import { ERROR_NOTICE_CLASS } from "../ui/AccountFormStyles.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export const PluginsGithubImportFormView = ({ onSuccess }) => {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(""),
    [text, setText] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    handleSubmit = async (event) => {
      event.preventDefault();
      try {
        setText("");
        setIsDisabled(true);
        let value2 = await (0, PluginImportAndValidation.fetchPluginFromGithub)(
          value,
        );
        onSuccess(value2);
      } catch (error) {
        console.error(error);
        setText(
          _({
            id: "e6Mc3R",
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
      <Stack layout="column" responsiveRow className="sm:items-center" gap="2">
        <StyledTextInput
          data-element-id="plugin-url-input"
          name="url"
          required={true}
          pattern={PluginImportAndValidation.GITHUB_PLUGIN_REGEX.source}
          placeholder={_({
            id: "c6C22d",
          })}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={isDisabled}
        />
        <ThemedButton
          type="submit"
          disabled={isDisabled}
          data-element-id="continue-import-plugin-button"
          className="shrink-0"
        >
          {isDisabled ? <LoadingSpinner className="w-4 h-4" /> : null}
          <span>
            <Trans id="KhmHXQ" />
          </span>
        </ThemedButton>
      </Stack>
      {text ? <div className={ERROR_NOTICE_CLASS}>{text}</div> : null}
    </Stack>
  );
};
