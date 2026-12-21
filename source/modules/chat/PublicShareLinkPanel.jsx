import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
        <div className="my-4 text-lg text-center font-bold">
          <Trans id="Uautv5" />
        </div>
        {showManageSharedLinks ? (
          <div className="my-4 text-start">
            <Trans
              id="V5qHtW"
              components={{
                0: (
                  <Button
                    data-element-id="share-link-manage-shared-links-button"
                    onClick={onOpenManageSharedLinks}
                    variant="link"
                    weight="semibold"
                    layout="inlineCenter"
                    gap="1"
                  />
                ),
              }}
            />
          </div>
        ) : (
          <div className="my-4 text-center">
            <Trans id="36Sd6M" />
          </div>
        )}
        <div className="my-4">
          <Stack layout="row" align="center" justify="between">
            <Stack textSize="sm" weight="semibold" className="my-2">
              <Trans id="uYL3GC" />
            </Stack>
            <div>
              {flag
                ? _({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </Stack>
          <Field
            as="input"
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
        </div>
        <div className="my-4">
          <Stack layout="row" align="center" justify="between">
            <div className="text-sm font-semibold my-2 text-red-500">
              <Trans id="J5C0cq" />
            </div>
            <div>
              {flag2
                ? _({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </Stack>
          <Field
            as="input"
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
        </div>
      </div>
    </div>
  );
}
export { PublicShareLinkPanel };
