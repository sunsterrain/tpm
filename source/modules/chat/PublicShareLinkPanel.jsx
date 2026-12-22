import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Field } from "../components/ui/Field.jsx";
function PublicShareLinkPanel({
  link,
  deleteLink,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false);
  return (
    <div>
      <div className={""}>
        <Stack my="4" textSize="lg" textAlign="center" weight="bold">
          <Trans id="Uautv5" />
        </Stack>
        {showManageSharedLinks ? (
          <Stack my="4" textAlign="start">
            <Trans
              id="V5qHtW"
              components={{
                0: (
                  <LinkButton
                    data-element-id="share-link-manage-shared-links-button"
                    onClick={onOpenManageSharedLinks}
                    weight="semibold"
                    layout="inlineCenter"
                    gap="1"
                  />
                ),
              }}
            />
          </Stack>
        ) : (
          <Stack my="4" textAlign="center">
            <Trans id="36Sd6M" />
          </Stack>
        )}
        <Stack my="4">
          <SplitRow>
            <Stack textSize="sm" weight="semibold" my="2">
              <Trans id="uYL3GC" />
            </Stack>
            <div>
              {flag
                ? _({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </SplitRow>
          <Field
            data-element-id="share-link-public-link-input"
            onClick={() => {
              setFlag(true);
              navigator.clipboard?.writeText(link);
            }}
            variant="raisedLight"
            scale="field"
            rounded="md"
            layout="none"
            value={link}
            readOnly={true}
          />
        </Stack>
        <Stack my="4">
          <SplitRow>
            <Stack
              textSize="sm"
              weight="semibold"
              my="2"
              className="text-red-500"
            >
              <Trans id="J5C0cq" />
            </Stack>
            <div>
              {flag2
                ? _({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </SplitRow>
          <Field
            data-element-id="share-link-delete-link-input"
            onClick={() => {
              setFlag2(true);
              navigator.clipboard?.writeText(deleteLink);
            }}
            variant="raisedLight"
            scale="field"
            rounded="md"
            layout="none"
            value={deleteLink}
            readOnly={true}
          />
        </Stack>
      </div>
    </div>
  );
}
export { PublicShareLinkPanel };
