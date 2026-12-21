import "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import * as React from "react";
function SaleCouponButton({ campaign }) {
  return campaign.isCyberMonday ? <Trans id="hj7X66" /> : <Trans id="wTzlQn" />;
}
function CouponCodeCopyButton({ code }) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    if (!flag) return;
    let setTimeoutResult = setTimeout(() => setFlag(false), 1500);
    return () => clearTimeout(setTimeoutResult);
  }, [flag]);
  let handleClick = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setFlag(true);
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
        id: "jbB6y5",
        values: {
          code,
        },
      })}
      data-tooltip-id="global"
      data-tooltip-content={_(
        flag
          ? {
              id: "6V3Ea3",
            }
          : {
              id: "oRH1PC",
            },
      )}
      className="inline-grid rounded-md border border-dashed border-white/70 bg-white/15 px-1.5 py-0.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span
        className={
          flag ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"
        }
      >
        {code}
      </span>
      {flag ? (
        <span className="col-start-1 row-start-1 font-sans" aria-live="polite">
          <Trans id="6V3Ea3" />
        </span>
      ) : null}
    </button>
  );
}
export { SaleCouponButton };
export { CouponCodeCopyButton };
