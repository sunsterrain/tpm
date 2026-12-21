import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
function FeatureUpgradeNotice({ name }) {
  let { _: n } = useLingui();
  return (
    <div className="font-semibold bg-white dark:bg-zinc-900 text-red-600 dark:text-red-400 rounded-md py-2 px-4 text-xs border border-red-500">
      <Trans
        id="IIlsZb"
        values={{
          0:
            name ||
            n({
              id: "FHVG-T",
            }),
        }}
      />
      {"."}{" "}
      <button
        data-element-id="feature-not-available-buy-button"
        onClick={() => document.getElementById("nav-buy-button").click()}
        className="underline"
      >
        <Trans id="HPC6Gz" />
      </button>
      .
    </div>
  );
}
export { FeatureUpgradeNotice };
