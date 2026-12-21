import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { ReactIconsPair } from "../icons/ReactIconsPair.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
function ImageAltTextToggle({ ...t }) {
  let [n, i] = React.useState(false),
    imgRef = React.useRef(null),
    [o, d] = React.useState(false);
  return (
    <span className="block relative">
      {t.alt ? (
        <ReactJsxRuntime.Fragment>
          {n ? (
            <span className="absolute block inset-0 text-white p-4 bg-black/90 overflow-auto p-4 text-sm z-10">
              {t.alt}
            </span>
          ) : null}
          <button
            data-element-id="image-alt-text-toggle-button"
            onClick={() => i(!n)}
            className="bg-gray-500/50 text-white font-semibold text-xs px-2 py-1 rounded-md absolute start-2 bottom-2 hover:bg-gray-500 active:bg-gray-600 transition-colors z-20"
          >
            <Trans id="u2HO_d" />
          </button>
        </ReactJsxRuntime.Fragment>
      ) : null}
      {o ? (
        <a
          data-element-id="image-open-link"
          href={IsHttpUrl(t.src) ? t.src : void 0}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-8 my-4 text-xs text-gray-500 font-medium rounded-md bg-black/5 text-center flex items-center justify-center gap-1 flex-wrap hover:bg-black/10 active:bg-black/20 transition-colors cursor-pointer"
        >
          <ReactIconsPair className="w-4 h-4 text-red-500" />
          <span>
            <Trans id="nL-HHD" />
          </span>
        </a>
      ) : (
        <img
          ref={imgRef}
          onError={() => {
            d(true);
          }}
          className={(t.className || "") + " error-fallback-gray"}
          {...t}
        />
      )}
    </span>
  );
}
export { ImageAltTextToggle };
