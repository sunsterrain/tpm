import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ShareLinkManageSharedLinksButton } from "../components/buttons/ShareLinkManageSharedLinksButton.jsx";
import { RowBetween } from "../components/layout/Row.jsx";
import { TextInput } from "../components/forms/Inputs.jsx";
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
                  <ShareLinkManageSharedLinksButton
                    onClick={onOpenManageSharedLinks}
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
          <RowBetween>
            <div className="text-sm font-semibold my-2">
              <Trans id="uYL3GC" />
            </div>
            <div>
              {flag
                ? _({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </RowBetween>
          <TextInput
            data-element-id="share-link-public-link-input"
            onClick={() => {
              setFlag(true);
              navigator.clipboard?.writeText(link);
            }}
            value={link}
            readOnly={true}
          />
        </div>
        <div className="my-4">
          <RowBetween>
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
          </RowBetween>
          <TextInput
            data-element-id="share-link-delete-link-input"
            onClick={() => {
              setFlag2(true);
              navigator.clipboard?.writeText(deleteLink);
            }}
            value={deleteLink}
            readOnly={true}
          />
        </div>
      </div>
    </div>
  );
}
export { PublicShareLinkPanel };
