import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { messageFWsBTs, UsedByLimitsView } from "../Agents.jsx";
import { FormTitle } from "../components/ui/FormTitle.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { AdminLimitsRuleItem } from "./AdminLimitsRuleItem.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import {
  LIMIT_RULE_TYPE,
  normalizeRuleNumbers,
} from "../providers/UsageLimitUtilities.jsx";
import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
export const AdminLimitsRulesetForm = ({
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
  const { i18n, _ } = useLingui();
  const [groupName, setGroupName] = useState(group.name);
  const [rules, setRules] = useState(group.rules || []);
  const [text, setText] = useState("");
  const [isDisabled, setIsDisabled] = useState("");
  const [showUsedByLimits, setShowUsedByLimits] = useState(false);
  const length = usedByLimits.length;
  const handleSavingChange = async () => {
    try {
      setIsDisabled("save");
      onSavingChange?.(true);
      setText("");
      if (!groupName.trim()) return;
      if (rules.length === 0) {
        setText(
          _({
            id: "K94kXQ" /* Add at least one rule. */,
          }),
        );
        return;
      }
      const savedGroup = {
        id: group.id || group.tempID || uuidv4(),
        name: groupName,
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
                body: JSON.stringify(savedGroup),
              })
            : await fetch("/api/hosted/limit-groups", {
                headers: {
                  "Content-Type": "application/json",
                },
                method: "POST",
                body: JSON.stringify(savedGroup),
              })
        ).ok
      ) {
        setText(i18n._(messageFWsBTs));
        return;
      }
      toast.success(
        _({
          id: "AKZN8U" /* Saved! */,
        }),
      );
      onSaved?.(savedGroup);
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
        handleSavingChange();
      }}
      space="6"
      padding="4"
      rounded="xl"
      bordered
      antialiased
      line="slateLight"
      fill="white"
      className={joinClassNames(className)}
    >
      {title ? (
        <DialogTitleText
          as="h3"
          tone="strong"
          scale="xl2"
          weight="semibold"
          layout="center"
        >
          {title}
        </DialogTitleText>
      ) : null}
      <FieldLabel layout="column" gap="2">
        <FormTitle as="span">
          <Trans id="nUY_TW" /* Ruleset name */ />
        </FormTitle>
        <StyledTextInput
          data-element-id="admin-limits-ruleset-form-name-input"
          placeholder={_({
            id: "nUY_TW" /* Ruleset name */,
          })}
          value={groupName}
          onChange={(event) => setGroupName(event.target.value)}
          required={true}
        />
      </FieldLabel>
      {usedByLimits.length > 0 ? (
        <Stack space="2">
          <MutedText as="p">
            {_({
              id: "yG8LKz" /* Used by {usedByLimitsCount} limits. Changes apply to all of them. */,
              values: {
                usedByLimitsCount: length,
              },
            })}{" "}
            <TextLinkButton
              data-element-id="admin-limits-ruleset-used-by-toggle-button"
              type="button"
              aria-expanded={showUsedByLimits}
              onClick={() =>
                setShowUsedByLimits(
                  (previousShowUsedByLimits) => !previousShowUsedByLimits,
                )
              }
            >
              {showUsedByLimits
                ? _({
                    id: "VwziL4" /* Hide limits */,
                  })
                : _({
                    id: "EAlyBt" /* Show limits */,
                  })}
            </TextLinkButton>
          </MutedText>
          {showUsedByLimits ? (
            <UsedByLimitsView usedByLimits={usedByLimits} />
          ) : null}
        </Stack>
      ) : null}
      <Stack space="2">
        <FormTitle as="div">
          <Trans id="4EZrJN" /* Rules */ />
        </FormTitle>
        <AdminLimitsRuleItem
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
            <Trans id="dEgA5A" /* Cancel */ />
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
              <Trans id="EkH9pt" /* Update */ />
            </span>
          ) : (
            <span>
              <Trans id="tfDRzk" /* Save */ />
            </span>
          )}
        </ThemedButton>
      </WrappingRow>
    </Stack>
  );
};
