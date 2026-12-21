import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { PlusIcon } from "../ChatStorage.jsx";
import {
  LINK_BUTTON_CLASS,
  DANGER_LINK_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { UserSecurityPasskeys } from "../components/layout/UserSecurityPasskeys.jsx";
import { UserSecurityPasskeyList } from "../components/layout/UserSecurityPasskeyList.jsx";
import { UserSecurityPasskeyItem } from "../components/layout/UserSecurityPasskeyItem.jsx";
import { UserSecurityPasskeyReaddHint } from "../components/layout/UserSecurityPasskeyReaddHint.jsx";
let options = {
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
  let { i18n, _: _ } = useLingui(),
    items = passkeys.items || [],
    matches = items.length >= passkeys.max,
    matches2 = 0 === items.length && canUsePasskeysHere,
    callback = (value) => i18n.date(new Date(value), options),
    value2 = null;
  canUsePasskeysHere
    ? passkeys.canAddHere
      ? matches &&
        (value2 = _({
          id: "0pSIGv",
          values: {
            max: passkeys.max,
          },
        }))
      : (value2 = _({
          id: "xSylY_",
        }))
    : (value2 = _({
        id: "YjvhJv",
      }));
  return (
    <UserSecurityPasskeys>
      <dt className="font-medium text-slate-900 dark:text-white">
        <Trans id="UZKLEA" />
      </dt>
      <dd className="text-slate-600 dark:text-slate-400">
        {matches2 ? (
          <p>
            <Trans id="tEyAdG" />
          </p>
        ) : null}
        {items.length > 0 ? (
          <UserSecurityPasskeyList>
            {items.map((item) => (
              <UserSecurityPasskeyItem data-element-key={item.id} key={item.id}>
                <div className="min-w-0 flex-1">
                  <div
                    title={item.name}
                    className="line-clamp-2 break-words text-slate-900 dark:text-white"
                  >
                    {item.name}
                  </div>
                  <div>
                    {item.lastUsedAt ? (
                      <Trans
                        id="13frX3"
                        values={{
                          0: callback(item.createdAt),
                          1: callback(item.lastUsedAt),
                        }}
                      />
                    ) : (
                      <Trans
                        id="phr7Gl"
                        values={{
                          0: callback(item.createdAt),
                        }}
                      />
                    )}
                  </div>
                  {false === item.canSignIn ? (
                    <UserSecurityPasskeyReaddHint data-element-key={item.id}>
                      <Trans id="QssVEf" />
                    </UserSecurityPasskeyReaddHint>
                  ) : null}
                  {item.usableHere ? null : (
                    <div className="break-words">
                      <Trans
                        id="ZxKZCn"
                        values={{
                          0: item.domain,
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <button
                    type="button"
                    data-element-id="user-security-passkey-rename-button"
                    data-element-key={item.id}
                    aria-label={_({
                      id: "0TnCvC",
                      values: {
                        0: item.name,
                      },
                    })}
                    className={joinClassNames(
                      LINK_BUTTON_CLASS,
                      "-my-2.5 py-2.5",
                    )}
                    onClick={() => onRename(item)}
                  >
                    <Trans id="2wxgft" />
                  </button>
                  {canRemove ? (
                    <button
                      type="button"
                      data-element-id="user-security-passkey-remove-button"
                      data-element-key={item.id}
                      aria-label={_({
                        id: "w61W3L",
                        values: {
                          0: item.name,
                        },
                      })}
                      className={joinClassNames(
                        DANGER_LINK_CLASS,
                        "-my-2.5 py-2.5",
                      )}
                      onClick={() => onRemove(item)}
                    >
                      <Trans id="t_YqKh" />
                    </button>
                  ) : null}
                </div>
              </UserSecurityPasskeyItem>
            ))}
          </UserSecurityPasskeyList>
        ) : null}
        {value2 ? (
          <p
            data-element-id="user-security-passkey-unavailable"
            className={joinClassNames(MUTED_TEXT_CLASS, "mt-2")}
          >
            {value2}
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
    </UserSecurityPasskeys>
  );
}
export { PasskeyManagement };
