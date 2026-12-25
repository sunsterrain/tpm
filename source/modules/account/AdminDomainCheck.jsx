import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
function AdminDomainCheck({ domain }) {
  return (
    <Button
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
      hoverFill="gray"
      rounded="full"
      transition="all"
      scale="xs"
      padding="chip"
      border
      overflowHidden
      line="gray500"
      ms="2"
      className="py-0 my-0 max-w-[24px] group-hover:max-w-[100px]"
    >
      <Text hidden className="group-hover:inline-block" nowrap>
        <Trans id="1gDRRp" /* Check Domain */ />
      </Text>
      <Text tone="captionGray" className="group-hover:hidden" nowrap>
        ?
      </Text>
    </Button>
  );
}
export { AdminDomainCheck };
