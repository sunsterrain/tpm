import type { Passkey } from "../../shared/types";
import { useLingui, Trans } from "@lingui/react";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { TermLabel } from "./ui/TermLabel.tsx";
import { TermValue } from "./ui/TermValue.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { List } from "../../shared/ui/List.tsx";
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
  const { i18n, _ }: any = useLingui();
  const registeredPasskeys = passkeys.items || [];
  const hasReachedLimit = registeredPasskeys.length >= passkeys.max;
  const showEmptyState = registeredPasskeys.length === 0 && canUsePasskeysHere;
  const formatDate = (createdAt: string | number | Date) =>
    i18n.date(new Date(createdAt), DATE_FORMAT);
  let addPasskeyHint = null;
  if (canUsePasskeysHere) {
    if (passkeys.canAddHere) {
      if (hasReachedLimit) {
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
        {showEmptyState ? (
          <p>
            <Trans
              id="tEyAdG" /* When you log in, use your fingerprint, face or screen lock instead of a code from your aut... */
            />
          </p>
        ) : null}
        {registeredPasskeys.length > 0 ? (
          <List data-element-id="user-security-passkey-list" divide="glass">
            {registeredPasskeys.map((item) => (
              <SecuritySettingRow
                as="li"
                data-element-id="user-security-passkey-item"
                data-element-key={item.id}
                py="2.5"
                key={item.id}
              >
                <Stack minZero grow>
                  <Box title={item.name} tone="strong" breakWords lineClamp="2">
                    {item.name}
                  </Box>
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
                    <Box
                      data-element-id="user-security-passkey-readd-hint"
                      data-element-key={item.id}
                      breakWords
                    >
                      <Trans
                        id="QssVEf" /* To sign in with this passkey without an email code, add a new passkey, then remove this on... */
                      />
                    </Box>
                  ) : null}
                  {item.usableHere ? null : (
                    <Box breakWords>
                      <Trans
                        id="ZxKZCn"
                        /* Works only at {0} */ values={{
                          0: item.domain,
                        }}
                      />
                    </Box>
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
                    py="2.5"
                    my="-2.5"
                    onClick={() => onRename(item)}
                  >
                    <Trans id="2wxgft" /* Rename */ />
                  </TextLinkButton>
                  {canRemove ? (
                    <Button
                      type="button"
                      data-element-id="user-security-passkey-remove-button"
                      data-element-key={item.id}
                      aria-label={_({
                        id: "w61W3L" /* Remove {0} */,
                        values: {
                          0: item.name,
                        },
                      })}
                      variant="dangerLink"
                      py="2.5"
                      my="-2.5"
                      onClick={() => onRemove(item)}
                    >
                      <Trans id="t_YqKh" /* Remove */ />
                    </Button>
                  ) : null}
                </Row>
              </SecuritySettingRow>
            ))}
          </List>
        ) : null}
        {addPasskeyHint ? (
          <Paragraph data-element-id="user-security-passkey-unavailable" mt="2" look="muted">
            {addPasskeyHint}
          </Paragraph>
        ) : (
          <Button
            type="button"
            data-element-id="user-security-add-passkey-button"
            layout="inlineRow"
            gap="1"
            py="2.5"
            variant="textLink"
            mt="2"
            mb="-2.5"
            onClick={onAdd}
          >
            <PlusIcon size="4" aria-hidden="true" />
            <Trans id="Oa4IM-" /* Add a passkey */ />
          </Button>
        )}
      </TermValue>
    </Stack>
  );
}
