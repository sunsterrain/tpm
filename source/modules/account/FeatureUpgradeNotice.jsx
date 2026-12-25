import { useLingui, Trans } from "@lingui/react";
import { Box } from "../components/ui/Box.jsx";
function FeatureUpgradeNotice({ name }) {
  const { _ } = useLingui();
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
    >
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
    </Box>
  );
}
export { FeatureUpgradeNotice };
