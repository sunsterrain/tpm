import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { FeatureNotAvailableBuyButton } from "../components/buttons/FeatureNotAvailableBuyButton.jsx";
function FeatureUpgradeNotice({ name }) {
  let { _: _ } = useLingui();
  return (
    <div className="font-semibold bg-white dark:bg-zinc-900 text-red-600 dark:text-red-400 rounded-md py-2 px-4 text-xs border border-red-500">
      <Trans
        id="IIlsZb"
        values={{
          0:
            name ||
            _({
              id: "FHVG-T",
            }),
        }}
      />
      {"."}{" "}
      <FeatureNotAvailableBuyButton
        onClick={() => document.getElementById("nav-buy-button").click()}
      >
        <Trans id="HPC6Gz" />
      </FeatureNotAvailableBuyButton>
      .
    </div>
  );
}
export { FeatureUpgradeNotice };
