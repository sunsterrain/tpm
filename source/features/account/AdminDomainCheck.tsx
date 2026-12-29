import { Trans } from "@lingui/react";

import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function AdminDomainCheckButton(props: ButtonProps) {
  return (
    <Button
      className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all text-xs px-2 border overflow-hidden border-gray-500 ms-2 py-0 my-0 max-w-[24px] group-hover:max-w-[100px]"
      {...props}
    />
  );
}

export function AdminDomainCheck({ domain }: { domain: string }) {
  return (
    <AdminDomainCheckButton
      data-element-id="admin-domain-check-button"
      onClick={(event) => {
        const searchURL = `https://instantdomainsearch.com/?q=${domain}`;
        const screenX = event.screenX;
        const screenY = event.screenY;
        window.open(searchURL, "_blank", `width=600,height=500,left=${screenX},top=${screenY}`);
      }}
    >
      <span className="hidden group-hover:inline-block whitespace-nowrap">
        <Trans id="Check Domain" />
      </span>
      <span className="text-gray-500 group-hover:hidden whitespace-nowrap">?</span>
    </AdminDomainCheckButton>
  );
}
