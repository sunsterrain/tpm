import { useLingui, Trans } from "@lingui/react";
function FeatureUpgradeNotice({ name }) {
  const { _ } = useLingui();
  return (
    <div className="font-semibold bg-white dark:bg-zinc-900 text-red-600 dark:text-red-400 rounded-md py-2 px-4 text-xs border border-red-500">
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
    </div>
  );
}
export { FeatureUpgradeNotice };
