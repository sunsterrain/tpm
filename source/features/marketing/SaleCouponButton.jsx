import { tooltip } from "../../shared/ui/tooltip.js";
import { Trans, useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { PricingSaleCopyCodeButton } from "./PricingSaleCopyCodeButton.jsx";

export function SaleCouponButton({ campaign }) {
  return campaign.isCyberMonday ? (
    <Trans id="hj7X66" /* Cyber Monday */ />
  ) : (
    <Trans id="wTzlQn" /* Black Friday */ />
  );
}

export function CouponCodeCopyButton({ code }) {
  const { _ } = useLingui();
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) return;
    const timeoutID = setTimeout(() => setIsCopied(false), 1500);
    return () => clearTimeout(timeoutID);
  }, [isCopied]);
  const copyCouponCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <PricingSaleCopyCodeButton
      type="button"
      data-element-id="pricing-sale-copy-code-button"
      onClick={copyCouponCode}
      aria-label={_({
        id: "jbB6y5" /* Copy code {code} */,
        values: {
          code,
        },
      })}
      {...tooltip(
        _(
          isCopied
            ? {
                id: "6V3Ea3" /* Copied */,
              }
            : {
                id: "oRH1PC" /* Copy code */,
              },
        ),
      )}
    >
      <span
        className={
          isCopied
            ? "invisible col-start-1 row-start-1"
            : "col-start-1 row-start-1"
        }
      >
        {code}
      </span>
      {isCopied ? (
        <span className="col-start-1 row-start-1 font-sans" aria-live="polite">
          <Trans id="6V3Ea3" /* Copied */ />
        </span>
      ) : null}
    </PricingSaleCopyCodeButton>
  );
}
