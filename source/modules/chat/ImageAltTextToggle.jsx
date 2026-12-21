import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { ReactIconsPair } from "../icons/ReactIconsPair.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { ImageAltTextToggleButton } from "../components/buttons/ImageAltTextToggleButton.jsx";
import { ImageOpenLink } from "../components/links/ImageOpenLink.jsx";
function ImageAltTextToggle({ ...rest }) {
  let [flag, setFlag] = React.useState(false),
    imgRef = React.useRef(null),
    [flag2, setFlag2] = React.useState(false);
  return (
    <span className="block relative">
      {rest.alt ? (
        <ReactJsxRuntime.Fragment>
          {flag ? (
            <span className="absolute block inset-0 text-white p-4 bg-black/90 overflow-auto p-4 text-sm z-10">
              {rest.alt}
            </span>
          ) : null}
          <ImageAltTextToggleButton onClick={() => setFlag(!flag)}>
            <Trans id="u2HO_d" />
          </ImageAltTextToggleButton>
        </ReactJsxRuntime.Fragment>
      ) : null}
      {flag2 ? (
        <ImageOpenLink
          href={IsHttpUrl(rest.src) ? rest.src : void 0}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ReactIconsPair className="w-4 h-4 text-red-500" />
          <span>
            <Trans id="nL-HHD" />
          </span>
        </ImageOpenLink>
      ) : (
        <img
          ref={imgRef}
          onError={() => {
            setFlag2(true);
          }}
          className={(rest.className || "") + " error-fallback-gray"}
          {...rest}
        />
      )}
    </span>
  );
}
export { ImageAltTextToggle };
