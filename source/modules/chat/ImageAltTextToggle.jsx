import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { ReactIconsPair } from "../icons/ReactIconsPair.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
function ImageAltTextToggle({ ...rest }) {
  const [isAltTextShown, setIsAltTextShown] = useState(false);
  const imgRef = useRef(null);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  return (
    <Text block position="relative">
      {rest.alt ? (
        <>
          {isAltTextShown ? (
            <span className="absolute block inset-0 text-white p-4 bg-black/90 overflow-auto p-4 text-sm z-10">
              {rest.alt}
            </span>
          ) : null}
          <Button
            data-element-id="image-alt-text-toggle-button"
            onClick={() => setIsAltTextShown(!isAltTextShown)}
            rounded="md"
            weight="semibold"
            transition="colors"
            scale="xs"
            padding="mini"
            position="absolute"
            className="bg-gray-500/50 text-white start-2 bottom-2 hover:bg-gray-500 active:bg-gray-600 z-20"
          >
            <Trans id="u2HO_d" /* ALT */ />
          </Button>
        </>
      ) : null}
      {hasLoadFailed ? (
        <a
          data-element-id="image-open-link"
          href={IsHttpUrl(rest.src) ? rest.src : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-8 my-4 text-xs text-gray-500 font-medium rounded-md bg-black/5 text-center flex items-center justify-center gap-1 flex-wrap hover:bg-black/10 active:bg-black/20 transition-colors cursor-pointer"
        >
          <ReactIconsPair className="w-4 h-4 text-red-500" />
          <span>
            <Trans id="nL-HHD" /* Image failed to load */ />
          </span>
        </a>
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
