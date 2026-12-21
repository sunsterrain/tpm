import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { tO, tS, UsedByLimitsView } from "../Agents.jsx";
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
export const AdminLimitsRulesetFormView = ({
  group,
  title,
  onCancel,
  className,
  onSaved,
  onSavingChange,
  usedByLimits = [],
  supportedLimitTypes = [
    tO.W.MESSAGES_BY_TIME,
    tO.W.CHARACTERS_BY_MESSAGE_AND_TIME,
    tO.W.CHARACTERS_BY_MESSAGE,
    tO.W.TOKENS_BY_TIME,
  ],
}) => {
  let { i18n, _: m } = useLingui(),
    [x, p] = React.useState(group.name),
    [rules, setRules] = React.useState(group.rules || []),
    [b, v] = React.useState(""),
    [j, y] = React.useState(""),
    [N, w] = React.useState(false),
    k = usedByLimits.length,
    O = async () => {
      try {
        y("save");
        onSavingChange?.(true);
        v("");
        if (!x.trim()) return;
        if (0 === rules.length)
          return void v(
            m({
              id: "K94kXQ",
            }),
          );
        let t = {
          id: group.id || group.tempID || uuidv4(),
          name: x,
          rules: (0, tO.s)(rules),
        };
        if (
          !(
            group.id
              ? await fetch(`/api/hosted/limit-groups/${group.id}`, {
                  headers: {
                    "Content-Type": "application/json",
                  },
                  method: "PATCH",
                  body: JSON.stringify(t),
                })
              : await fetch("/api/hosted/limit-groups", {
                  headers: {
                    "Content-Type": "application/json",
                  },
                  method: "POST",
                  body: JSON.stringify(t),
                })
          ).ok
        )
          return void v(i18n._(tS));
        toast.success(
          m({
            id: "AKZN8U",
          }),
        );
        onSaved?.(t);
      } catch (error) {
        v(i18n._(tS));
      } finally {
        y("");
        onSavingChange?.(false);
      }
    };
  return (
    <form
      data-element-id="admin-limits-ruleset-form"
      onSubmit={(e) => {
        e.preventDefault();
        O();
      }}
      className={joinClassNames(
        "antialiased border border-slate-200 rounded-xl p-4 bg-white space-y-6",
        className,
      )}
    >
      {title ? (
        <DialogTitle
          as="h3"
          className="text-2xl text-center font-semibold text-slate-900 dark:text-white"
        >
          {title}
        </DialogTitle>
      ) : null}
      <label className="flex flex-col gap-2">
        <span className={FIELD_TITLE_CLASS}>
          <Trans id="nUY_TW" />
        </span>
        <StyledTextInput
          data-element-id="admin-limits-ruleset-form-name-input"
          placeholder={m({
            id: "nUY_TW",
          })}
          value={x}
          onChange={(e) => p(e.target.value)}
          required={true}
        />
      </label>
      {usedByLimits.length > 0 ? (
        <div className="space-y-2">
          <p className={MUTED_TEXT_CLASS}>
            {m({
              id: "yG8LKz",
              values: {
                usedByLimitsCount: k,
              },
            })}{" "}
            <button
              data-element-id="admin-limits-ruleset-used-by-toggle-button"
              type="button"
              className={LINK_BUTTON_CLASS}
              aria-expanded={N}
              onClick={() => w((e) => !e)}
            >
              {N
                ? m({
                    id: "VwziL4",
                  })
                : m({
                    id: "EAlyBt",
                  })}
            </button>
          </p>
          {N ? <UsedByLimitsView usedByLimits={usedByLimits} /> : null}
        </div>
      ) : null}
      <div className="space-y-2">
        <div className={FIELD_TITLE_CLASS}>
          <Trans id="4EZrJN" />
        </div>
        <AdminLimitsRuleItemView
          rules={rules}
          setRules={setRules}
          supportedLimitTypes={supportedLimitTypes}
          disabled={!!j}
        />
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {b ? (
          <p
            role="alert"
            className="w-full text-sm text-red-600 dark:text-red-400"
          >
            {b}
          </p>
        ) : null}
        <ThemedButton
          data-element-id="admin-limits-ruleset-form-cancel-button"
          disabled={!!j}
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
          disabled={j}
        >
          {"save" === j ? <LoadingSpinner /> : null}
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
      </div>
    </form>
  );
};
