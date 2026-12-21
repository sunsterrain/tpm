import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
function PublicShareLinkPanel({
  link,
  deleteLink,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let { _: l } = useLingui(),
    [o, d] = React.useState(false),
    [c, u] = React.useState(false);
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
                  <button
                    data-element-id="share-link-manage-shared-links-button"
                    onClick={onOpenManageSharedLinks}
                    className="font-semibold text-blue-500 hover:underline inline-flex items-center justify-center gap-1"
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
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold my-2">
              <Trans id="uYL3GC" />
            </div>
            <div>
              {o
                ? l({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </div>
          <input
            data-element-id="share-link-public-link-input"
            onClick={() => {
              d(true);
              navigator.clipboard?.writeText(link);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
            value={link}
            readOnly={true}
          />
        </div>
        <div className="my-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold my-2 text-red-500">
              <Trans id="J5C0cq" />
            </div>
            <div>
              {c
                ? l({
                    id: "PiH3UR",
                  })
                : ""}
            </div>
          </div>
          <input
            data-element-id="share-link-delete-link-input"
            onClick={() => {
              u(true);
              navigator.clipboard?.writeText(deleteLink);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
            value={deleteLink}
            readOnly={true}
          />
        </div>
      </div>
    </div>
  );
}
export { PublicShareLinkPanel };
