import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import {
  UsageLimitUtilitiesSectionAlias,
  messageFWsBTs,
  UsedByLimitsView,
} from "../Agents.jsx";
import {
  FIELD_TITLE_CLASS,
  MUTED_TEXT_CLASS,
  LINK_BUTTON_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { DialogTitle } from "@headlessui/react";
import * as React from "react";
import { AdminLimitsRuleItemView } from "./AdminLimitsRuleItemView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
export const AdminLimitsRulesetFormView = ({
  group,
  title,
  onCancel,
  className,
  onSaved,
  onSavingChange,
  usedByLimits = [],
  supportedLimitTypes = [
    UsageLimitUtilitiesSectionAlias.W.MESSAGES_BY_TIME,
    UsageLimitUtilitiesSectionAlias.W.CHARACTERS_BY_MESSAGE_AND_TIME,
    UsageLimitUtilitiesSectionAlias.W.CHARACTERS_BY_MESSAGE,
    UsageLimitUtilitiesSectionAlias.W.TOKENS_BY_TIME,
  ],
}) => {
  let { i18n, _: _ } = useLingui(),
    [value, setValue] = React.useState(group.name),
    [rules, setRules] = React.useState(group.rules || []),
    [text, setText] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(""),
    [N, callback] = React.useState(false),
    length = usedByLimits.length,
    callback2 = async () => {
      try {
        setIsDisabled("save");
        onSavingChange?.(true);
        setText("");
        if (!value.trim()) return;
        if (rules.length === 0)
          return void setText(
            _({
              id: "K94kXQ",
            }),
          );
        let value2 = {
          id: group.id || group.tempID || uuidv4(),
          name: value,
          rules: (0, UsageLimitUtilitiesSectionAlias.s)(rules),
        };
        if (
          !(
            group.id
              ? await fetch(`/api/hosted/limit-groups/${group.id}`, {
                  headers: {
                    "Content-Type": "application/json",
                  },
                  method: "PATCH",
                  body: JSON.stringify(value2),
                })
              : await fetch("/api/hosted/limit-groups", {
                  headers: {
                    "Content-Type": "application/json",
                  },
                  method: "POST",
                  body: JSON.stringify(value2),
                })
          ).ok
        )
          return void setText(i18n._(messageFWsBTs));
        toast.success(
          _({
            id: "AKZN8U",
          }),
        );
        onSaved?.(value2);
      } catch (error) {
        setText(i18n._(messageFWsBTs));
      } finally {
        setIsDisabled("");
        onSavingChange?.(false);
      }
    };
  return (
    <Stack
      as="form"
      data-element-id="admin-limits-ruleset-form"
      onSubmit={(event) => {
        event.preventDefault();
        callback2();
      }}
      space="6"
      padding="4"
      rounded="xl"
      bordered
      antialiased
      className={joinClassNames("border-slate-200 bg-white", className)}
    >
      {title ? (
        <DialogTitle
          as="h3"
          className="text-2xl text-center font-semibold text-slate-900 dark:text-white"
        >
          {title}
        </DialogTitle>
      ) : null}
      <FieldLabel layout="column" gap="2">
        <span className={FIELD_TITLE_CLASS}>
          <Trans id="nUY_TW" />
        </span>
        <StyledTextInput
          data-element-id="admin-limits-ruleset-form-name-input"
          placeholder={_({
            id: "nUY_TW",
          })}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          required={true}
        />
      </FieldLabel>
      {usedByLimits.length > 0 ? (
        <Stack space="2">
          <p className={MUTED_TEXT_CLASS}>
            {_({
              id: "yG8LKz",
              values: {
                usedByLimitsCount: length,
              },
            })}{" "}
            <button
              data-element-id="admin-limits-ruleset-used-by-toggle-button"
              type="button"
              className={LINK_BUTTON_CLASS}
              aria-expanded={N}
              onClick={() => callback((value2) => !value2)}
            >
              {N
                ? _({
                    id: "VwziL4",
                  })
                : _({
                    id: "EAlyBt",
                  })}
            </button>
          </p>
          {N ? <UsedByLimitsView usedByLimits={usedByLimits} /> : null}
        </Stack>
      ) : null}
      <Stack space="2">
        <div className={FIELD_TITLE_CLASS}>
          <Trans id="4EZrJN" />
        </div>
        <AdminLimitsRuleItemView
          rules={rules}
          setRules={setRules}
          supportedLimitTypes={supportedLimitTypes}
          disabled={!!isDisabled}
        />
      </Stack>
      <Stack layout="wrap" align="center" justify="end" gap="2">
        {text ? (
          <Text as="p" role="alert" fullWidth scale="sm" tone="danger">
            {text}
          </Text>
        ) : null}
        <ThemedButton
          data-element-id="admin-limits-ruleset-form-cancel-button"
          disabled={!!isDisabled}
          onClick={onCancel}
          theme="light-slate"
        >
          <span>
            <Trans id="dEgA5A" />
          </span>
        </ThemedButton>
        <ThemedButton
          data-element-id="admin-limits-ruleset-form-save-button"
          type="submit"
          disabled={isDisabled}
        >
          {isDisabled === "save" ? <LoadingSpinner /> : null}
          {group.id ? (
            <span>
              <Trans id="EkH9pt" />
            </span>
          ) : (
            <span>
              <Trans id="tfDRzk" />
            </span>
          )}
        </ThemedButton>
      </Stack>
    </Stack>
  );
};
