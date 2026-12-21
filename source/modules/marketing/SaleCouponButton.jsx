import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let SaleCouponButtonApi;
let SaleCouponButtonSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport;
SaleCouponButtonApi = {
  f: function ({
    campaign
  }) {
    return campaign.isCyberMonday ? <LinguiReact.O id={"hj7X66"} /> : <LinguiReact.O id={"wTzlQn"} />;
  }
};
var React = ReactImport;
SaleCouponButtonSection1 = {
  f: function ({
    code
  }) {
    let {
        _: s
      } = (0, LinguiReact.z)(),
      [r, a] = (0, React.useState)(false);
    (0, React.useEffect)(() => {
      if (!r) return;
      let e = setTimeout(() => a(false), 1500);
      return () => clearTimeout(e);
    }, [r]);
    let l = async () => {
      try {
        await navigator.clipboard.writeText(code), a(true);
      } catch (error) {
        console.error(error);
      }
    };
    return <button type={"button"} data-element-id={"pricing-sale-copy-code-button"} onClick={l} aria-label={s({
      id: "jbB6y5",
      values: {
        code
      }
    })} data-tooltip-id={"global"} data-tooltip-content={s(r ? {
      id: "6V3Ea3"
    } : {
      id: "oRH1PC"
    })} className={"inline-grid rounded-md border border-dashed border-white/70 bg-white/15 px-1.5 py-0.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"}>
        {[<span className={r ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"}>
            {code}
          </span>, r ? <span className={"col-start-1 row-start-1 font-sans"} aria-live={"polite"}>
              {<LinguiReact.O id={"6V3Ea3"} />}
            </span> : null]}
      </button>;
  }
};
export { SaleCouponButtonSection1, SaleCouponButtonApi };
