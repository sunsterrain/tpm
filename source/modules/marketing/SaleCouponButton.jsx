import "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import * as React from "react";
import { PricingSaleCopyCodeButton } from "../components/buttons/PricingSaleCopyCodeButton.jsx";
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
    <PricingSaleCopyCodeButton
      type="button"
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
    </PricingSaleCopyCodeButton>
  );
}
export { SaleCouponButton };
export { CouponCodeCopyButton };
