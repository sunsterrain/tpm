import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { PlusIcon } from "../ChatStorage.jsx";
import {
  LINK_BUTTON_CLASS,
  DANGER_LINK_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
let r = {
  year: "numeric",
  month: "short",
  day: "numeric",
};
function PasskeyManagement({
  passkeys,
  canUsePasskeysHere,
  canRemove = true,
  onAdd,
  onRename,
  onRemove,
}) {
  let { i18n, _: m } = useLingui(),
    h = passkeys.items || [],
    f = h.length >= passkeys.max,
    p = 0 === h.length && canUsePasskeysHere,
    b = (e) => i18n.date(new Date(e), r),
    g = null;
  canUsePasskeysHere
    ? passkeys.canAddHere
      ? f &&
        (g = m({
          id: "0pSIGv",
          values: {
            max: passkeys.max,
          },
        }))
      : (g = m({
          id: "xSylY_",
        }))
    : (g = m({
        id: "YjvhJv",
      }));
  return (
    <div data-element-id="user-security-passkeys" className="py-3">
      <dt className="font-medium text-slate-900 dark:text-white">
        <Trans id="UZKLEA" />
      </dt>
      <dd className="text-slate-600 dark:text-slate-400">
        {p ? (
          <p>
            <Trans id="tEyAdG" />
          </p>
        ) : null}
        {h.length > 0 ? (
          <ul
            data-element-id="user-security-passkey-list"
            className="divide-y divide-slate-200 dark:divide-white/10"
          >
            {h.map((e) => (
              <li
                data-element-id="user-security-passkey-item"
                data-element-key={e.id}
                className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                key={e.id}
              >
                <div className="min-w-0 flex-1">
                  <div
                    title={e.name}
                    className="line-clamp-2 break-words text-slate-900 dark:text-white"
                  >
                    {e.name}
                  </div>
                  <div>
                    {e.lastUsedAt ? (
                      <Trans
                        id="13frX3"
                        values={{
                          0: b(e.createdAt),
                          1: b(e.lastUsedAt),
                        }}
                      />
                    ) : (
                      <Trans
                        id="phr7Gl"
                        values={{
                          0: b(e.createdAt),
                        }}
                      />
                    )}
                  </div>
                  {false === e.canSignIn ? (
                    <div
                      data-element-id="user-security-passkey-readd-hint"
                      data-element-key={e.id}
                      className="break-words"
                    >
                      <Trans id="QssVEf" />
                    </div>
                  ) : null}
                  {e.usableHere ? null : (
                    <div className="break-words">
                      <Trans
                        id="ZxKZCn"
                        values={{
                          0: e.domain,
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <button
                    type="button"
                    data-element-id="user-security-passkey-rename-button"
                    data-element-key={e.id}
                    aria-label={m({
                      id: "0TnCvC",
                      values: {
                        0: e.name,
                      },
                    })}
                    className={joinClassNames(
                      LINK_BUTTON_CLASS,
                      "-my-2.5 py-2.5",
                    )}
                    onClick={() => onRename(e)}
                  >
                    <Trans id="2wxgft" />
                  </button>
                  {canRemove ? (
                    <button
                      type="button"
                      data-element-id="user-security-passkey-remove-button"
                      data-element-key={e.id}
                      aria-label={m({
                        id: "w61W3L",
                        values: {
                          0: e.name,
                        },
                      })}
                      className={joinClassNames(
                        DANGER_LINK_CLASS,
                        "-my-2.5 py-2.5",
                      )}
                      onClick={() => onRemove(e)}
                    >
                      <Trans id="t_YqKh" />
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
        {g ? (
          <p
            data-element-id="user-security-passkey-unavailable"
            className={joinClassNames(MUTED_TEXT_CLASS, "mt-2")}
          >
            {g}
          </p>
        ) : (
          <button
            type="button"
            data-element-id="user-security-add-passkey-button"
            className={joinClassNames(
              LINK_BUTTON_CLASS,
              "mt-2 -mb-2.5 inline-flex items-center gap-1 py-2.5",
            )}
            onClick={onAdd}
          >
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <Trans id="Oa4IM-" />
          </button>
        )}
      </dd>
    </div>
  );
}
export { PasskeyManagement };
