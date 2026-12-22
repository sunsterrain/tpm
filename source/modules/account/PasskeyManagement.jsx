import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { PlusIcon } from "../ChatStorage.jsx";
import {
  LINK_BUTTON_CLASS,
  DANGER_LINK_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { TermLabel } from "../components/common/TermLabel.jsx";
import { TermValue } from "../components/common/TermValue.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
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
    matches2 = items.length === 0 && canUsePasskeysHere,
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
    <Stack data-element-id="user-security-passkeys" py="3">
      <TermLabel>
        <Trans id="UZKLEA" />
      </TermLabel>
      <TermValue>
        {matches2 ? (
          <p>
            <Trans id="tEyAdG" />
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
                  {item.canSignIn === false ? (
                    <div
                      data-element-id="user-security-passkey-readd-hint"
                      data-element-key={item.id}
                      className="break-words"
                    >
                      <Trans id="QssVEf" />
                    </div>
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
                </Stack>
                <Row noShrink gap="4">
                  <TextLinkButton
                    type="button"
                    data-element-id="user-security-passkey-rename-button"
                    data-element-key={item.id}
                    aria-label={_({
                      id: "0TnCvC",
                      values: {
                        0: item.name,
                      },
                    })}
                    className="-my-2.5 py-2.5"
                    onClick={() => onRename(item)}
                  >
                    <Trans id="2wxgft" />
                  </TextLinkButton>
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
                </Row>
              </Column>
            ))}
          </ul>
        ) : null}
        {value2 ? (
          <Paragraph
            data-element-id="user-security-passkey-unavailable"
            mt="2"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
            {value2}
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
            <Trans id="Oa4IM-" />
          </Button>
        )}
      </TermValue>
    </Stack>
  );
}
export { PasskeyManagement };
