import { Trans, useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
function SaleCouponButton({ campaign }) {
  return campaign.isCyberMonday ? (
    <Trans id="hj7X66" /* Cyber Monday */ />
  ) : (
    <Trans id="wTzlQn" /* Black Friday */ />
  );
}
function CouponCodeCopyButton({ code }) {
  const { _ } = useLingui();
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) return;
    const setTimeoutResult = setTimeout(() => setIsCopied(false), 1500);
    return () => clearTimeout(setTimeoutResult);
  }, [isCopied]);
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <button
      type="button"
      data-element-id="pricing-sale-copy-code-button"
      onClick={handleClick}
      aria-label={_({
        id: "jbB6y5" /* Copy code {code} */,
        values: {
          code,
        },
      })}
      data-tooltip-id="global"
      data-tooltip-content={_(
        isCopied
          ? {
              id: "6V3Ea3" /* Copied */,
            }
          : {
              id: "oRH1PC" /* Copy code */,
            },
      )}
      className="inline-grid rounded-md border border-dashed border-white/70 bg-white/15 px-1.5 py-0.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
    </button>
  );
}
export { SaleCouponButton };
export { CouponCodeCopyButton };
