import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { AdminDomainCheckButton } from "./AdminDomainCheckButton.tsx";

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
      <Text hidden className="group-hover:inline-block" nowrap>
        <Trans id="1gDRRp" /* Check Domain */ />
      </Text>
      <Text tone="captionGray" className="group-hover:hidden" nowrap>
        ?
      </Text>
    </AdminDomainCheckButton>
  );
}
