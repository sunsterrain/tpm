import type { UsageLimitRule } from "../../shared/types";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { UsedByLimitsNote } from "./AgentsPageElements.tsx";
import { FormTitle } from "../../shared/ui/FormTitle.tsx";
import { MutedText } from "../../shared/ui/MutedText.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { AdminLimitRules } from "./AdminLimitRules.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { LIMIT_RULE_TYPE, normalizeRuleNumbers } from "../account/UsageLimitUtilities.ts";
import { DialogTitleText } from "../../shared/ui/DialogTitleText.tsx";
import type { DialogTitleTextProps } from "../../shared/ui/DialogTitleText.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEvent, ReactNode } from "react";

function AdminLimitsRulesetFormSection(props: StackProps) {
  return (
    <Stack
      space="6"
      padding="4"
      rounded="xl"
      bordered
      antialiased
      line="slateLight"
      fill="white"
      {...props}
    />
  );
}

function RulesetFormTitle(props: DialogTitleTextProps) {
  return <DialogTitleText tone="strong" scale="xl2" weight="semibold" layout="center" {...props} />;
}

interface AdminLimitsRulesetFormProps {
  group: any;
  title?: ReactNode;
  onCancel: (event: MouseEvent<any>) => void;
  className: string;
  onSaved: (event: { id: any; name: string; rules: UsageLimitRule[] }) => void;
  onSavingChange?: (value: boolean) => void;
  usedByLimits?: any[];
  supportedLimitTypes?: string[];
}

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
}: AdminLimitsRulesetFormProps) => {
  const { i18n, _ }: any = useLingui();
  const [groupName, setGroupName] = useState(group.name);
  const [rules, setRules] = useState(group.rules || []);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState("");
  const [showUsedByLimits, setShowUsedByLimits] = useState(false);
  const length = usedByLimits.length;
  const handleSavingChange = async () => {
    try {
      setIsSaving("save");
      onSavingChange?.(true);
      setErrorMessage("");
      if (!groupName.trim()) return;
      if (rules.length === 0) {
        setErrorMessage(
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
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      toast.success(
        _({
          id: "AKZN8U" /* Saved! */,
        }),
      );
      onSaved?.(savedGroup);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
    } finally {
      setIsSaving("");
      onSavingChange?.(false);
    }
  };
  return (
    <AdminLimitsRulesetFormSection
      as="form"
      data-element-id="admin-limits-ruleset-form"
      onSubmit={(event) => {
        event.preventDefault();
        handleSavingChange();
      }}
      className={className}
    >
      {title ? <RulesetFormTitle as="h3">{title}</RulesetFormTitle> : null}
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
                setShowUsedByLimits((previousShowUsedByLimits) => !previousShowUsedByLimits)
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
          {showUsedByLimits ? <UsedByLimitsNote usedByLimits={usedByLimits} /> : null}
        </Stack>
      ) : null}
      <Stack space="2">
        <FormTitle as="div">
          <Trans id="4EZrJN" /* Rules */ />
        </FormTitle>
        <AdminLimitRules
          rules={rules}
          setRules={setRules}
          supportedLimitTypes={supportedLimitTypes}
          disabled={!!isSaving}
        />
      </Stack>
      <WrappingRow align="center" justify="end" gap="2">
        {errorMessage ? (
          <Paragraph role="alert" fullWidth scale="sm" tone="danger">
            {errorMessage}
          </Paragraph>
        ) : null}
        <ThemedButton
          data-element-id="admin-limits-ruleset-form-cancel-button"
          disabled={!!isSaving}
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
          disabled={isSaving as any}
        >
          {isSaving === "save" ? <LoadingSpinner /> : null}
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
    </AdminLimitsRulesetFormSection>
  );
};
