import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import "react";
import { AdminDomainCheckButton } from "../components/buttons/AdminDomainCheckButton.jsx";
function AdminDomainCheck({ domain }) {
  return (
    <AdminDomainCheckButton
      onClick={(event) => {
        let text = `https://instantdomainsearch.com/?q=${domain}`,
          screenX = event.screenX,
          screenY = event.screenY;
        window.open(
          text,
          "_blank",
          `width=600,height=500,left=${screenX},top=${screenY}`,
        );
      }}
    >
      <span className="hidden group-hover:inline-block whitespace-nowrap">
        <Trans id="1gDRRp" />
      </span>
      <span className="text-gray-500 group-hover:hidden whitespace-nowrap">
        ?
      </span>
    </AdminDomainCheckButton>
  );
}
export { AdminDomainCheck };
