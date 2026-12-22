import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { oauthBodyFormatOptions } from "../Plugins.jsx";
import {
  CARD_BORDER_CLASS,
  WARNING_NOTICE_CLASS,
  MUTED_TEXT_CLASS,
  INLINE_LINK_CLASS,
  FIELD_LABEL_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
export function PluginsOauthDocsLinkView({
  oauthConfig,
  onUpdated,
  links,
  sharedOAuthConnectionID = null,
  sharedOAuthConnections,
  isAdmin,
}) {
  let { i18n, _: _10 } = useLingui(),
    [state, setState] = React.useState(sharedOAuthConnectionID),
    [value, setValue] = React.useState(oauthConfig?.scopes || ""),
    [value2, setValue2] = React.useState(oauthConfig?.contentType || "json"),
    [value3, setValue3] = React.useState(oauthConfig?.tokenURL || ""),
    [value4, setValue4] = React.useState(oauthConfig?.authorizationURL || ""),
    [value5, setValue5] = React.useState(oauthConfig?.accessType || "offline"),
    [value6, setValue6] = React.useState(oauthConfig?.prompt || ""),
    matches = state === null,
    isDisabled = !matches,
    value7 = React.useMemo(() => {
      state !== null &&
        sharedOAuthConnections?.find(
          (sharedOAuthConnection) => sharedOAuthConnection.id === state,
        );
    }, [state, sharedOAuthConnections]);
  React.useEffect(() => {
    if (value7) {
      setValue(value7.oauthConfig?.scopes || "");
      setValue2(value7.oauthConfig?.contentType || "json");
      setValue3(value7.oauthConfig?.tokenURL || "");
      setValue4(value7.oauthConfig?.authorizationURL || "");
    } else {
      setValue(oauthConfig?.scopes || "");
      setValue2(oauthConfig?.contentType || "json");
      setValue3(oauthConfig?.tokenURL || "");
      setValue4(oauthConfig?.authorizationURL || "");
    }
  }, [value7, oauthConfig]);
  return (
    <Stack space="4" padding="4" className={JoinClassNames(CARD_BORDER_CLASS)}>
      {sharedOAuthConnections?.length > 0 ? (
        <div className={WARNING_NOTICE_CLASS}>
          <Trans
            id="If-9as"
            components={{
              0: <b />,
            }}
          />
        </div>
      ) : null}
      {matches ? (
        <div className={MUTED_TEXT_CLASS}>
          <Trans
            id="s5AiGM"
            components={{
              0: <b />,
              1: <b />,
              2: (
                <a
                  data-element-id="plugins-oauth-docs-link"
                  href={
                    links?.pluginsOauthDocs ||
                    "https://docs.typingmind.com/plugins/oauth-2.0-authentication-for-plugins"
                  }
                  className={INLINE_LINK_CLASS}
                  target="_blank"
                  rel="noreferrer noopener"
                />
              ),
            }}
          />
        </div>
      ) : null}
      {sharedOAuthConnections?.length > 0 ? (
        <Stack space="2">
          <label className={FIELD_LABEL_CLASS}>
            <Trans id="8rcG6m" />
          </label>
          <PrefixedSelect
            data-element-id="plugins-oauth-source-select"
            value={state || ""}
            onChange={(event) => setState(event.target.value || null)}
            options={[
              {
                value: "",
                label: _10({
                  id: "Y3v3wr",
                }),
              },
              ...sharedOAuthConnections.map((sharedOAuthConnection) => ({
                value: sharedOAuthConnection.id,
                label: sharedOAuthConnection.title,
              })),
            ]}
          />
        </Stack>
      ) : null}
      <Stack space="4">
        <FieldLabel layout="block" spaceY="2">
          <Text block>
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="WyzrCD" />
            </span>
            <Text block mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="vTNv5F" />
            </Text>
          </Text>
          <StyledTextInput
            data-element-id="plugins-oauth-authorization-url-input"
            placeholder="https://example.com/oauth/authorize"
            disabled={isDisabled}
            value={value4}
            onChange={(event) => setValue4(event.target.value)}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <Text block>
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="vWNv6D" />
            </span>
            <Text block mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="GSIi_s" />
            </Text>
            {isAdmin ? (
              <Text
                block
                mt="1"
                scale="sm"
                className="text-amber-700 dark:text-amber-400"
              >
                <Trans
                  id="b0Xwjp"
                  components={{
                    0: (
                      <a
                        data-element-id="plugins-oauth-debug-logs-link"
                        href="/admin/audit-logs?tab=debug"
                        className={INLINE_LINK_CLASS}
                        target="_blank"
                      />
                    ),
                  }}
                />
              </Text>
            ) : null}
          </Text>
          <StyledTextInput
            data-element-id="plugins-oauth-token-url-input"
            placeholder="https://example.com/oauth/token"
            disabled={isDisabled}
            value={value3}
            onChange={(event) => setValue3(event.target.value)}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <Text block>
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="IbYr_u" />
            </span>
            <Text block mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="O6y01T" />
            </Text>
          </Text>
          <PrefixedSelect
            data-element-id="plugins-oauth-content-type-select"
            disabled={isDisabled}
            value={value2}
            onChange={(event) => setValue2(event.target.value)}
            options={oauthBodyFormatOptions.map(({ labelMsg, ...rest }) => ({
              ...rest,
              label: labelMsg ? i18n._(labelMsg) : rest.label,
            }))}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <Text block>
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="N_rFzD" />
            </span>
            <Text block mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="86dQmw" />
            </Text>
          </Text>
          <StyledTextInput
            data-element-id="plugins-oauth-scope-input"
            placeholder="openid email profile"
            disabled={isDisabled}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <Text block>
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="eF9mAH" />
            </span>
            <Text block mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="hFoJs-" />
            </Text>
          </Text>
          <StyledTextInput
            data-element-id="plugins-oauth-access-type-input"
            placeholder="offline"
            value={value5}
            onChange={(event) => setValue5(event.target.value)}
            disabled={isDisabled}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <Text block>
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="W9uQXX" />
            </span>
            <Text block mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="0xdQjs" />
            </Text>
          </Text>
          <StyledTextInput
            data-element-id="plugins-oauth-prompt-input"
            placeholder="consent"
            value={value6}
            onChange={(event) => setValue6(event.target.value)}
            disabled={isDisabled}
          />
        </FieldLabel>
      </Stack>
      {sharedOAuthConnectionID !== state ||
      (matches &&
        (value !== oauthConfig?.scopes ||
          value2 !== oauthConfig?.contentType ||
          value3 !== oauthConfig?.tokenURL ||
          value4 !== oauthConfig?.authorizationURL ||
          value5 !== oauthConfig?.accessType ||
          value6 !== oauthConfig?.prompt)) ? (
        <Stack layout="wrap" align="center" gap="2">
          <ThemedButton
            data-element-id="plugins-oauth-save-button"
            onClick={() => {
              onUpdated(
                {
                  scopes: value,
                  contentType: value2,
                  tokenURL: value3,
                  authorizationURL: value4,
                  accessType: value5,
                  prompt: value6,
                },
                state,
              );
            }}
            type="submit"
            className="!text-sm"
          >
            <CheckIcon className="w-4 h-4" />
            <span>
              <Trans id="tfDRzk" />
            </span>
          </ThemedButton>
          <ThemedButton
            data-element-id="plugins-oauth-discard-button"
            theme="light-slate"
            onClick={() => {
              setState(sharedOAuthConnectionID);
              setValue(oauthConfig?.scopes || "");
              setValue2(oauthConfig?.contentType || "json");
              setValue3(oauthConfig?.tokenURL || "");
              setValue4(oauthConfig?.authorizationURL || "");
              setValue6(oauthConfig?.prompt || "");
              setValue5(oauthConfig?.accessType || "offline");
            }}
            type="submit"
            className="!text-sm"
          >
            <CloseIcon className="w-4 h-4" />
            <span>
              <Trans id="3EbjfR" />
            </span>
          </ThemedButton>
        </Stack>
      ) : null}
    </Stack>
  );
}
