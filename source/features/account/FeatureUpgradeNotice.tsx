import { Button } from "../../shared/ui/Button.tsx";
import { useLingui, Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function FeatureUnavailableNotice(props: StackProps) {
  return (
    <Box
      tone="danger"
      fill="page"
      rounded="md"
      textSize="xs"
      weight="semibold"
      px="4"
      py="2"
      bordered
      className="border-red-500"
      {...props}
    />
  );
}

export function FeatureUpgradeNotice({ name }: { name?: string }) {
  const { _ } = useLingui();
  return (
    <FeatureUnavailableNotice>
      <Trans
        id="IIlsZb"
        /* 🔒 {0} is not available for your current plan. Please buy or upgrade your license key to u... */ values={{
          0:
            name ||
            _({
              id: "FHVG-T" /* This feature */,
            }),
        }}
      />
      {"."}{" "}
      <Button
        data-element-id="feature-not-available-buy-button"
        onClick={() => document.getElementById("nav-buy-button")!.click()}
        underline
      >
        <Trans id="HPC6Gz" /* Buy or Upgrade Here */ />
      </Button>
      .
    </FeatureUnavailableNotice>
  );
}
