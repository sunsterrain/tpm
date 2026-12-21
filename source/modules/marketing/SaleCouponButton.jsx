import "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import * as React from "react";
function SaleCouponButton({ campaign }) {
  return campaign.isCyberMonday ? <Trans id="hj7X66" /> : <Trans id="wTzlQn" />;
}
function CouponCodeCopyButton({ code }) {
  let { _: s } = useLingui(),
    [r, a] = React.useState(false);
  React.useEffect(() => {
    if (!r) return;
    let e = setTimeout(() => a(false), 1500);
    return () => clearTimeout(e);
  }, [r]);
  let l = async () => {
    try {
      await navigator.clipboard.writeText(code);
      a(true);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <button
      type="button"
      data-element-id="pricing-sale-copy-code-button"
      onClick={l}
      aria-label={s({
        id: "jbB6y5",
        values: {
          code,
        },
      })}
      data-tooltip-id="global"
      data-tooltip-content={s(
        r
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
          r ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"
        }
      >
        {code}
      </span>
      {r ? (
        <span className="col-start-1 row-start-1 font-sans" aria-live="polite">
          <Trans id="6V3Ea3" />
        </span>
      ) : null}
    </button>
  );
}
export { SaleCouponButton };
export { CouponCodeCopyButton };
