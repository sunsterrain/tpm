import { useLingui, Trans } from "@lingui/react";

import { FeatureUnavailableNotice } from "./FeatureUpgradeNoticeElements.jsx";
function FeatureUpgradeNotice({ name }) {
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
      <button
        data-element-id="feature-not-available-buy-button"
        onClick={() => document.getElementById("nav-buy-button").click()}
        className="underline"
      >
        <Trans id="HPC6Gz" /* Buy or Upgrade Here */ />
      </button>
      .
    </FeatureUnavailableNotice>
  );
}
export { FeatureUpgradeNotice };
