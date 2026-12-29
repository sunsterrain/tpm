import type { Passkey } from "../../shared/types";
import { useLingui, Trans } from "@lingui/react";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

import { TermLabel } from "./ui/TermLabel.tsx";
import { TermValue } from "./ui/TermValue.tsx";

import { Button } from "../../shared/ui/Button.tsx";

import { SecuritySettingRow } from "./ui/SecuritySettingRow.tsx";
import type { MouseEventHandler } from "react";

const DATE_FORMAT = {
  year: "numeric",
  month: "short",
  day: "numeric",
};

interface PasskeyManagementProps {
  passkeys: { items?: Passkey[]; max: number; canAddHere?: boolean; [key: string]: any };
  canUsePasskeysHere: boolean;
  canRemove?: boolean;
  onAdd: MouseEventHandler<HTMLButtonElement>;
  onRename: (passkey: Passkey) => void;
  onRemove: (passkey: Passkey) => void;
}

export function PasskeyManagement({
  passkeys,
  canUsePasskeysHere,
  canRemove = true,
  onAdd,
  onRename,
  onRemove,
}: PasskeyManagementProps) {
  const { i18n, _: translate }: any = useLingui();
  const registeredPasskeys = passkeys.items || [];
  const hasReachedLimit = registeredPasskeys.length >= passkeys.max;
  const showEmptyState = registeredPasskeys.length === 0 && canUsePasskeysHere;
  const formatDate = (createdAt: string | number | Date) =>
    i18n.date(new Date(createdAt), DATE_FORMAT);
  let addPasskeyHint = null;
  if (canUsePasskeysHere) {
    if (passkeys.canAddHere) {
      if (hasReachedLimit) {
        addPasskeyHint = translate(
          "You can have up to {max} passkeys. Remove one to add another.",
          {
            max: passkeys.max,
          },
        );
      }
    } else {
      addPasskeyHint = translate(
        "Passkeys can't be added at this web address. Ask your workspace admin which address to use.",
      );
    }
  } else {
    addPasskeyHint = translate(
      "Passkeys can't be added here. Open your workspace in Chrome, Safari, Edge or Firefox to add one.",
    );
  }
  return (
    <div data-element-id="user-security-passkeys" className="py-3">
      <TermLabel>
        <Trans id="Passkeys" />
      </TermLabel>
      <TermValue>
        {showEmptyState ? (
          <p>
            <Trans id="When you log in, use your fingerprint, face or screen lock instead of a code from your authenticator app." />
          </p>
        ) : null}
        {registeredPasskeys.length > 0 ? (
          <ul
            data-element-id="user-security-passkey-list"
            className="divide-y divide-slate-200 dark:divide-white/10"
          >
            {registeredPasskeys.map((item) => (
              <SecuritySettingRow
                as="li"
                data-element-id="user-security-passkey-item"
                data-element-key={item.id}
                className="py-2.5"
                key={item.id}
              >
                <div className="min-w-0 flex-1">
                  <div
                    title={item.name}
                    className="text-slate-900 dark:text-white break-words line-clamp-2"
                  >
                    {item.name}
                  </div>
                  <div>
                    {item.lastUsedAt ? (
                      <Trans
                        id="Added {0} · last used {1}"
                        values={{
                          0: formatDate(item.createdAt),
                          1: formatDate(item.lastUsedAt),
                        }}
                      />
                    ) : (
                      <Trans
                        id="Added {0} · not used yet"
                        values={{
                          0: formatDate(item.createdAt),
                        }}
                      />
                    )}
                  </div>
                  {item.canSignIn === false ? (
                    <div
                      data-element-id="user-security-passkey-readd-hint"
                      data-element-key={item.id}
                      className="break-words"
                    >
                      <Trans id="To sign in with this passkey without an email code, add a new passkey, then remove this one." />
                    </div>
                  ) : null}
                  {item.usableHere ? null : (
                    <div className="break-words">
                      <Trans
                        id="Works only at {0}"
                        values={{
                          0: item.domain,
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="flex items-center shrink-0 gap-4">
                  <TextLinkButton
                    type="button"
                    data-element-id="user-security-passkey-rename-button"
                    data-element-key={item.id}
                    aria-label={translate("Rename {0}", {
                      0: item.name,
                    })}
                    className="py-2.5 -my-2.5"
                    onClick={() => onRename(item)}
                  >
                    <Trans id="Rename" />
                  </TextLinkButton>
                  {canRemove ? (
                    <Button
                      type="button"
                      data-element-id="user-security-passkey-remove-button"
                      data-element-key={item.id}
                      aria-label={translate("Remove {0}", {
                        0: item.name,
                      })}
                      variant="dangerLink"
                      className="py-2.5 -my-2.5"
                      onClick={() => onRemove(item)}
                    >
                      <Trans id="Remove" />
                    </Button>
                  ) : null}
                </div>
              </SecuritySettingRow>
            ))}
          </ul>
        ) : null}
        {addPasskeyHint ? (
          <p
            data-element-id="user-security-passkey-unavailable"
            className="mt-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {addPasskeyHint}
          </p>
        ) : (
          <Button
            type="button"
            data-element-id="user-security-add-passkey-button"
            className="inline-flex items-center gap-1 py-2.5 mt-2 -mb-2.5"
            variant="textLink"
            onClick={onAdd}
          >
            <PlusIcon className="w-4 h-4" aria-hidden="true" />
            <Trans id="Add a passkey" />
          </Button>
        )}
      </TermValue>
    </div>
  );
}
