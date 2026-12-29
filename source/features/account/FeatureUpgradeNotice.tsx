import type { ComponentProps } from "react";
import { Button } from "../../shared/ui/Button.tsx";
import { useLingui, Trans } from "@lingui/react";

function FeatureUnavailableNotice(props: ComponentProps<"div">) {
  return (
    <div
      className="text-red-600 dark:text-red-400 bg-white dark:bg-zinc-900 rounded-md text-xs font-semibold px-4 py-2 border border-red-500"
      {...props}
    />
  );
}

export function FeatureUpgradeNotice({ name }: { name?: string }) {
  const { _: translate } = useLingui();
  return (
    <FeatureUnavailableNotice>
      <Trans
        id="🔒 {0} is not available for your current plan. Please buy or upgrade your license key to unlock this feature"
        values={{
          0: name || translate("This feature"),
        }}
      />
      {"."}{" "}
      <Button
        data-element-id="feature-not-available-buy-button"
        onClick={() => document.getElementById("nav-buy-button")!.click()}
        className="underline"
      >
        <Trans id="Buy or Upgrade Here" />
      </Button>
      .
    </FeatureUnavailableNotice>
  );
}
