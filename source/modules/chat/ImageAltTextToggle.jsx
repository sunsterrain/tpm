import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { ReactIconsPair } from "../icons/ReactIconsPair.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Text } from "../components/ui/Text.jsx";

import {
  ImageAltText,
  ImageAltTextToggleFrame,
  ImageOpenLink,
} from "./ImageAltTextToggleElements.jsx";
function ImageAltTextToggle({ ...rest }) {
  const [isAltTextShown, setIsAltTextShown] = useState(false);
  const imgRef = useRef(null);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  return (
    <Text block position="relative">
      {rest.alt ? (
        <>
          {isAltTextShown ? <ImageAltText>{rest.alt}</ImageAltText> : null}
          <ImageAltTextToggleFrame
            data-element-id="image-alt-text-toggle-button"
            onClick={() => setIsAltTextShown(!isAltTextShown)}
          >
            <Trans id="u2HO_d" /* ALT */ />
          </ImageAltTextToggleFrame>
        </>
      ) : null}
      {hasLoadFailed ? (
        <ImageOpenLink
          data-element-id="image-open-link"
          href={IsHttpUrl(rest.src) ? rest.src : undefined}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ReactIconsPair className="w-4 h-4 text-red-500" />
          <span>
            <Trans id="nL-HHD" /* Image failed to load */ />
          </span>
        </ImageOpenLink>
      ) : (
        <img
          ref={imgRef}
          onError={() => {
            setHasLoadFailed(true);
          }}
          className={(rest.className || "") + " error-fallback-gray"}
          {...rest}
        />
      )}
    </Text>
  );
}
export { ImageAltTextToggle };
