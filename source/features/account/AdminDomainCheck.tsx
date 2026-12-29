import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

function AdminDomainCheckButton(props: ButtonProps) {
  return (
    <Button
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
      <Text hidden className="group-hover:inline-block" nowrap>
        <Trans id="1gDRRp" /* Check Domain */ />
      </Text>
      <Text tone="captionGray" className="group-hover:hidden" nowrap>
        ?
      </Text>
    </AdminDomainCheckButton>
  );
}
