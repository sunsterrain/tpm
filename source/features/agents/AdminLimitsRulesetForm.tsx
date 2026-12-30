import {
  type ComponentProps,
  type ElementType,
  type MouseEvent,
  type ReactNode,
  useState,
} from "react";

import type { UsageLimitRule } from "../../shared/types";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

import { FormTitle } from "../../shared/ui/FormTitle.tsx";

import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { AdminLimitRules } from "./AdminLimitRules.tsx";

import { LIMIT_RULE_TYPE, normalizeRuleNumbers } from "../account/UsageLimitUtilities.ts";
import { DialogTitle } from "@headlessui/react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

function AdminLimitsRulesetFormSection({
  as: Tag = "div",
  className,
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className={`space-y-6 p-4 rounded-xl border antialiased border-slate-200 bg-white ${className ?? ""}`}
      {...props}
    />
  );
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
  const { i18n, _: translate }: any = useLingui();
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
        setErrorMessage(translate("Add at least one rule."));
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
      toast.success(translate("Saved!"));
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
      {title ? (
        <DialogTitle
          className="text-slate-900 dark:text-white text-2xl font-semibold text-center"
          as="h3"
        >
          {title}
        </DialogTitle>
      ) : null}
      <label className="flex flex-col gap-2">
        <FormTitle as="span">
          <Trans id="Ruleset name" />
        </FormTitle>
        <StyledTextInput
          data-element-id="admin-limits-ruleset-form-name-input"
          placeholder={translate("Ruleset name")}
          value={groupName}
          onChange={(event) => setGroupName(event.target.value)}
          required={true}
        />
      </label>
      {usedByLimits.length > 0 ? (
        <div className="space-y-2">
          <HelpText>
            {translate(
              "{usedByLimitsCount, plural, one {Used by # limit. Changes apply to it.} other {Used by # limits. Changes apply to all of them.}}",
              {
                usedByLimitsCount: length,
              },
            )}{" "}
            <TextLinkButton
              data-element-id="admin-limits-ruleset-used-by-toggle-button"
              type="button"
              aria-expanded={showUsedByLimits}
              onClick={() =>
                setShowUsedByLimits((previousShowUsedByLimits) => !previousShowUsedByLimits)
              }
            >
              {showUsedByLimits ? translate("Hide limits") : translate("Show limits")}
            </TextLinkButton>
          </HelpText>
          {showUsedByLimits ? <UsedByLimitsNote usedByLimits={usedByLimits} /> : null}
        </div>
      ) : null}
      <div className="space-y-2">
        <FormTitle as="div">
          <Trans id="Rules" />
        </FormTitle>
        <AdminLimitRules
          rules={rules}
          setRules={setRules}
          supportedLimitTypes={supportedLimitTypes}
          disabled={!!isSaving}
        />
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {errorMessage ? (
          <p role="alert" className="w-full text-sm text-red-600 dark:text-red-400">
            {errorMessage}
          </p>
        ) : null}
        <ThemedButton
          data-element-id="admin-limits-ruleset-form-cancel-button"
          disabled={!!isSaving}
          onClick={onCancel}
          theme="light-slate"
        >
          <span>
            <Trans id="Cancel" />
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
              <Trans id="Update" />
            </span>
          ) : (
            <span>
              <Trans id="Save" />
            </span>
          )}
        </ThemedButton>
      </div>
    </AdminLimitsRulesetFormSection>
  );
};

function UsedByLimitsList(props: ComponentProps<"ul">) {
  return (
    <ul
      className="space-y-2 text-sm overflow-auto custom-scrollbar text-slate-600 border-slate-200 ps-4 ms-1.5 border-s max-h-60"
      {...props}
    />
  );
}

function UsedByLimitsNote({ usedByLimits }: { usedByLimits: any[] }) {
  return (
    <UsedByLimitsList>
      {usedByLimits.map((usedByLimit) => (
        <li className="min-w-0" key={usedByLimit.id}>
          <span className="font-semibold text-slate-900 dark:text-white">{usedByLimit.title}</span>
          {usedByLimit.appliesToText ? ` \xb7 ${usedByLimit.appliesToText}` : null}
        </li>
      ))}
    </UsedByLimitsList>
  );
}
