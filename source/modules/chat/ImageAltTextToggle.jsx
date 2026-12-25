import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { ReactIconsPair } from "../icons/ReactIconsPair.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
function ImageAltTextToggle({ ...rest }) {
  const [isAltTextShown, setIsAltTextShown] = useState(false);
  const imgRef = useRef(null);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  return (
    <Text block position="relative">
      {rest.alt ? (
        <>
          {isAltTextShown ? (
            <Text
              tone="white"
              scale="sm"
              block
              padding="4"
              position="absolute"
              layer="10"
              edges="all"
              scroll="auto"
              className="bg-black/90"
            >
              {rest.alt}
            </Text>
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
            tone="white"
            layer="20"
            edge="start2"
            className="bg-gray-500/50 bottom-2 hover:bg-gray-500 active:bg-gray-600"
          >
            <Trans id="u2HO_d" /* ALT */ />
          </Button>
        </>
      ) : null}
      {hasLoadFailed ? (
        <Anchor
          data-element-id="image-open-link"
          href={IsHttpUrl(rest.src) ? rest.src : undefined}
          target="_blank"
          rel="noopener noreferrer"
          layout="row"
          tone="captionGray"
          scale="xs"
          weight="medium"
          gap="1"
          rounded="md"
          my="4"
          px="4"
          transition="colors"
          align="center"
          justify="center"
          cursor="pointer"
          className="py-8 bg-black/5 flex-wrap hover:bg-black/10 active:bg-black/20"
        >
          <ReactIconsPair className="w-4 h-4 text-red-500" />
          <span>
            <Trans id="nL-HHD" /* Image failed to load */ />
          </span>
        </Anchor>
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
