import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { messageFWsBTs, UsedByLimitsView } from "../Agents.jsx";
import { FormTitle } from "../components/ui/FormTitle.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { DialogTitle } from "@headlessui/react";
import * as React from "react";
import { AdminLimitsRuleItemView } from "./AdminLimitsRuleItemView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import {
  LIMIT_RULE_TYPE,
  normalizeRuleNumbers,
} from "../providers/UsageLimitUtilities.jsx";
export const AdminLimitsRulesetFormView = ({
  group,
  title,
  onCancel,
  className,
  onSaved,
  onSavingChange,
  usedByLimits = [],
  supportedLimitTypes = [
    LIMIT_RULE_TYPE.MESSAGES_BY_TIME,
    LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME,
    LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE,
    LIMIT_RULE_TYPE.TOKENS_BY_TIME,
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
          rules: normalizeRuleNumbers(rules),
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
        <FormTitle as="span">
          <Trans id="nUY_TW" />
        </FormTitle>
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
          <MutedText as="p">
            {_({
              id: "yG8LKz",
              values: {
                usedByLimitsCount: length,
              },
            })}{" "}
            <TextLinkButton
              data-element-id="admin-limits-ruleset-used-by-toggle-button"
              type="button"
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
            </TextLinkButton>
          </MutedText>
          {N ? <UsedByLimitsView usedByLimits={usedByLimits} /> : null}
        </Stack>
      ) : null}
      <Stack space="2">
        <FormTitle as="div">
          <Trans id="4EZrJN" />
        </FormTitle>
        <AdminLimitsRuleItemView
          rules={rules}
          setRules={setRules}
          supportedLimitTypes={supportedLimitTypes}
          disabled={!!isDisabled}
        />
      </Stack>
      <WrappingRow align="center" justify="end" gap="2">
        {text ? (
          <Paragraph role="alert" fullWidth scale="sm" tone="danger">
            {text}
          </Paragraph>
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
      </WrappingRow>
    </Stack>
  );
};
