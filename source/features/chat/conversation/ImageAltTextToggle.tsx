import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { ErrorCircleIcon } from "../../../shared/icons/libraryIcons.ts";
import { IsHttpUrl } from "../../../shared/utils/IsHttpUrl.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import { Anchor } from "../../../shared/ui/Anchor.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function ImageAltText(props: TextProps) {
  return (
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
      {...props}
    />
  );
}

function ImageAltTextToggleFrame(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

function ImageOpenLink(props: TextProps) {
  return (
    <Anchor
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
      {...props}
    />
  );
}

export function ImageAltTextToggle({ ...rest }: ComponentProps<"img">) {
  const [isAltTextShown, setIsAltTextShown] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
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
          <ErrorCircleIcon className="w-4 h-4 text-red-500" />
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
