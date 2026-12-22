import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { saveBlob as ChatStorage_y } from "../ChatStorage.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import { PaperclipIcon } from "../ChatStorage.jsx";
import { filesToAttachments } from "./AttachmentContentBuilders.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useFileUploader } from "../ModelResponse.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { Button } from "../components/ui/Button.jsx";
import { HiddenInput } from "../components/common/HiddenInput.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
let TrainingDataFileUploader = React.memo(function ({
  onAttachmentsParsed,
  disabled,
  forceUploadFile,
  storeAsMemoryBlob,
}) {
  let { i18n, _: _ } = useLingui(),
    [isDisabled, setIsDisabled] = React.useState(false),
    { uploadFileToCurrentUserStorage } = useFileUploader(),
    inputRef = React.useRef(null),
    handleChange = async (event) => {
      setIsDisabled(true);
      try {
        let map = new Map(),
          isMissing = storeAsMemoryBlob && !forceUploadFile,
          items = await filesToAttachments(event.target.files, {
            saveBlob: isMissing
              ? async ({ id: id, blob }) => {
                  map.set(id, URL.createObjectURL(blob));
                }
              : ChatStorage_y,
          }),
          mapped = items
            .filter((item) => item instanceof Error)
            .map((item) => item.message);
        if (mapped.length) {
          let joined = mapped
            .map((item) =>
              handleI18nMessage({
                i18n,
                message: item,
              }),
            )
            .join(", ");
          toast.error(
            _({
              id: "XqGZLt",
              values: {
                unsupportedFileList: joined,
              },
            }),
          );
        }
        let items2 = items;
        isMissing &&
          (items2 = items.map((item) => {
            if (item instanceof Error) return item;
            let value = map.get(item.metadata?.localBlobID);
            return value
              ? {
                  ...item,
                  metadata: {
                    ...item.metadata,
                    localBlobID: undefined,
                    memoryBlobURL: value,
                  },
                }
              : item;
          }));
        forceUploadFile &&
          (items2 = await Promise.all(
            items.map(async (item, index) => {
              if (item instanceof Error) return item;
              let value = event.target.files[index],
                { blobURL, errorMessage, blobID } =
                  await uploadFileToCurrentUserStorage({
                    file: value,
                  });
              if (errorMessage) throw Error(errorMessage);
              return {
                ...item,
                metadata: {
                  ...item.metadata,
                  localBlobID: undefined,
                },
                blobID,
                sync: {
                  blobID,
                  at: new Date(),
                  url: blobURL,
                },
              };
            }),
          ));
        let mapped2 = items2
          .filter((item) => !!item && !(item instanceof Error))
          .map((item) => ({
            ...item,
            id: uuidv4(),
          }));
        onAttachmentsParsed(mapped2);
      } catch (error) {
        console.error("Error while reading file: ", error);
        let handleI18nMessageResult = handleI18nMessage({
          i18n,
          message: error.message,
        });
        toast.error(
          _({
            id: "Uhcg5w",
            values: {
              errorMessage: handleI18nMessageResult,
            },
          }),
        );
      }
      setIsDisabled(false);
      event.target.value = "";
    };
  return (
    <ReactJsxRuntime.Fragment>
      <Button
        data-element-id="admin-training-data-add-files-button"
        disabled={disabled || isDisabled}
        rounded="md"
        weight="semibold"
        layout="inlineCenter"
        gap="1"
        transition="all"
        noShrink
        disabledCursor
        className={joinClassNames(
          "py-1 px-1 text-blue-500 hover:text-blue-600 disabled:text-gray-500",
          isDisabled ? "cursor-default" : "cursor-pointer",
        )}
        onClick={() => inputRef.current?.click()}
      >
        {isDisabled ? (
          <LoadingSpinner />
        ) : (
          <PaperclipIcon className="w-5 h-5" />
        )}
        <span>
          <Trans id="Vhdpu5" />
        </span>
      </Button>
      <HiddenInput
        data-element-id="admin-training-data-file-input"
        ref={inputRef}
        id="file-upload"
        name="file-upload"
        type="file"
        disabled={isDisabled}
        onChange={handleChange}
        multiple={true}
      />
    </ReactJsxRuntime.Fragment>
  );
});
function GearIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M15.94,7.441h0l-1.062-.163c-.124-.424-.292-.831-.505-1.218l.636-.867c.368-.501,.316-1.185-.124-1.623l-.456-.456c-.438-.439-1.121-.491-1.624-.124l-.867,.637c-.387-.213-.794-.381-1.217-.505l-.164-1.063c-.095-.614-.614-1.06-1.235-1.06h-.645c-.621,0-1.141,.446-1.235,1.061l-.163,1.062c-.424,.124-.831,.292-1.218,.505l-.867-.636c-.502-.367-1.185-.315-1.623,.125l-.456,.456c-.439,.439-.491,1.122-.124,1.624l.637,.867c-.212,.387-.381,.794-.505,1.217l-1.063,.164c-.614,.095-1.06,.614-1.06,1.235v.645c0,.621,.446,1.141,1.061,1.235l1.062,.163c.124,.424,.292,.831,.505,1.218l-.636,.867c-.367,.501-.315,1.184,.125,1.623l.456,.456c.439,.44,1.123,.492,1.624,.124l.867-.637c.387,.212,.794,.381,1.217,.505l.164,1.063c.095,.614,.614,1.06,1.235,1.06h.645c.621,0,1.141-.446,1.235-1.061l.163-1.062c.424-.124,.831-.292,1.218-.505l.867,.636c.501,.368,1.184,.315,1.623-.124l.456-.456c.439-.439,.491-1.122,.124-1.624l-.637-.867c.213-.387,.381-.794,.505-1.217l1.063-.164c.614-.095,1.06-.614,1.06-1.235v-.645c0-.621-.446-1.141-1.06-1.235Zm-6.94,3.809c-1.243,0-2.25-1.007-2.25-2.25s1.007-2.25,2.25-2.25,2.25,1.007,2.25,2.25-1.007,2.25-2.25,2.25Z"
          fill="currentColor"
        />
      </g>
    </SvgIcon>
  );
}
export { TrainingDataFileUploader };
export { GearIcon };
