import { useLingui, Trans } from "@lingui/react";
import { PlusIcon } from "../ChatStorage.jsx";
import {
  LINK_BUTTON_CLASS,
  DANGER_LINK_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { TermLabel } from "../components/common/TermLabel.jsx";
import { TermValue } from "../components/common/TermValue.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
const options = {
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
  const { i18n, _ } = useLingui();
  const items = passkeys.items || [];
  const matches = items.length >= passkeys.max;
  const matches2 = items.length === 0 && canUsePasskeysHere;
  const formatDate = (createdAt) => i18n.date(new Date(createdAt), options);
  let addPasskeyHint = null;
  if (canUsePasskeysHere) {
    if (passkeys.canAddHere) {
      if (matches) {
        addPasskeyHint = _({
          id: "0pSIGv" /* You can have up to {max} passkeys. Remove one to add another. */,
          values: {
            max: passkeys.max,
          },
        });
      }
    } else {
      addPasskeyHint = _({
        id: "xSylY_" /* Passkeys can't be added at this web address. Ask your workspace admin which address to use... */,
      });
    }
  } else {
    addPasskeyHint = _({
      id: "YjvhJv" /* Passkeys can't be added here. Open your workspace in Chrome, Safari, Edge or Firefox to ad... */,
    });
  }
  return (
    <Stack data-element-id="user-security-passkeys" py="3">
      <TermLabel>
        <Trans id="UZKLEA" /* Passkeys */ />
      </TermLabel>
      <TermValue>
        {matches2 ? (
          <p>
            <Trans
              id="tEyAdG" /* When you log in, use your fingerprint, face or screen lock instead of a code from your aut... */
            />
          </p>
        ) : null}
        {items.length > 0 ? (
          <ul
            data-element-id="user-security-passkey-list"
            className="divide-y divide-slate-200 dark:divide-white/10"
          >
            {items.map((item) => (
              <Column
                as="li"
                data-element-id="user-security-passkey-item"
                data-element-key={item.id}
                gap="1"
                py="2.5"
                responsiveRow
                className="sm:items-center sm:justify-between"
                gapSm="4"
                key={item.id}
              >
                <Stack minZero grow>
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
                        /* Added {0} · last used {1} */ values={{
                          0: formatDate(item.createdAt),
                          1: formatDate(item.lastUsedAt),
                        }}
                      />
                    ) : (
                      <Trans
                        id="phr7Gl"
                        /* Added {0} · not used yet */ values={{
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
                      <Trans
                        id="QssVEf" /* To sign in with this passkey without an email code, add a new passkey, then remove this on... */
                      />
                    </div>
                  ) : null}
                  {item.usableHere ? null : (
                    <div className="break-words">
                      <Trans
                        id="ZxKZCn"
                        /* Works only at {0} */ values={{
                          0: item.domain,
                        }}
                      />
                    </div>
                  )}
                </Stack>
                <Row noShrink gap="4">
                  <TextLinkButton
                    type="button"
                    data-element-id="user-security-passkey-rename-button"
                    data-element-key={item.id}
                    aria-label={_({
                      id: "0TnCvC" /* Rename {0} */,
                      values: {
                        0: item.name,
                      },
                    })}
                    className="-my-2.5 py-2.5"
                    onClick={() => onRename(item)}
                  >
                    <Trans id="2wxgft" /* Rename */ />
                  </TextLinkButton>
                  {canRemove ? (
                    <button
                      type="button"
                      data-element-id="user-security-passkey-remove-button"
                      data-element-key={item.id}
                      aria-label={_({
                        id: "w61W3L" /* Remove {0} */,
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
                      <Trans id="t_YqKh" /* Remove */ />
                    </button>
                  ) : null}
                </Row>
              </Column>
            ))}
          </ul>
        ) : null}
        {addPasskeyHint ? (
          <Paragraph
            data-element-id="user-security-passkey-unavailable"
            mt="2"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
            {addPasskeyHint}
          </Paragraph>
        ) : (
          <Button
            type="button"
            data-element-id="user-security-add-passkey-button"
            layout="inlineRow"
            gap="1"
            className={joinClassNames("mt-2 -mb-2.5 py-2.5", LINK_BUTTON_CLASS)}
            onClick={onAdd}
          >
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <Trans id="Oa4IM-" /* Add a passkey */ />
          </Button>
        )}
      </TermValue>
    </Stack>
  );
}
export { PasskeyManagement };
