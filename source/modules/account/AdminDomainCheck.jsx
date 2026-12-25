import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";

import { AdminDomainCheckButton } from "./AdminDomainCheckElements.jsx";
function AdminDomainCheck({ domain }) {
  return (
    <AdminDomainCheckButton
      data-element-id="admin-domain-check-button"
      onClick={(event) => {
        const text = `https://instantdomainsearch.com/?q=${domain}`;
        const screenX = event.screenX;
        const screenY = event.screenY;
        window.open(
          text,
          "_blank",
          `width=600,height=500,left=${screenX},top=${screenY}`,
        );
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
export { AdminDomainCheck };
