import { Trans } from "@lingui/react";
import { useRef, useState, type ComponentProps } from "react";
import { ErrorCircleIcon } from "../../../shared/icons/libraryIcons.ts";
import { IsHttpUrl } from "../../../shared/utils/IsHttpUrl.ts";

import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

function ImageAltText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-white text-sm block p-4 absolute z-10 inset-0 overflow-auto bg-black/90"
      {...props}
    />
  );
}

function ImageAltTextToggleFrame(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-semibold transition-colors text-xs px-2 py-1 absolute text-white z-20 start-2 bg-gray-500/50 bottom-2 hover:bg-gray-500 active:bg-gray-600"
      {...props}
    />
  );
}

function ImageOpenLink(props: ComponentProps<"a">) {
  return (
    <a
      className="flex items-center text-gray-500 text-xs font-medium gap-1 rounded-md my-4 px-4 transition-colors text-center justify-center cursor-pointer py-8 bg-black/5 flex-wrap hover:bg-black/10 active:bg-black/20"
      {...props}
    />
  );
}

export function ImageAltTextToggle({ ...rest }: ComponentProps<"img">) {
  const [isAltTextShown, setIsAltTextShown] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  return (
    <span className="block relative">
      {rest.alt ? (
        <>
          {isAltTextShown ? <ImageAltText>{rest.alt}</ImageAltText> : null}
          <ImageAltTextToggleFrame
            data-element-id="image-alt-text-toggle-button"
            onClick={() => setIsAltTextShown(!isAltTextShown)}
          >
            <Trans id="ALT" />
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
            <Trans id="Image failed to load" />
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
    </span>
  );
}
