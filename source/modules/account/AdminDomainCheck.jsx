import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import "react";
import { Text } from "../components/ui/Text.jsx";
function AdminDomainCheck({ domain }) {
  return (
    <button
      data-element-id="admin-domain-check-button"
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
      className="rounded-full border border-gray-500 px-2 py-0 text-xs my-0 ms-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all max-w-[24px] group-hover:max-w-[100px] overflow-hidden"
    >
      <span className="hidden group-hover:inline-block whitespace-nowrap">
        <Trans id="1gDRRp" />
      </span>
      <Text as="span" tone="captionGray" nowrap className="group-hover:hidden">
        ?
      </Text>
    </button>
  );
}
export { AdminDomainCheck };
