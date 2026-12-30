import { ShareOption } from "../../shared/ui/ShareOption.tsx";
import { clickDownloadLink } from "../../shared/utils/downloadFile.ts";

import { CloudIcon, JsonFileIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { md5Hash } from "../../shared/utils/encryption.ts";
import snakeCase from "lodash/snakeCase";
import type { Agent } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface ShareAgentOptionsProps {
  isSharing: boolean;
  isSharingNotAllowed: boolean;
  createShareLink: MouseEventHandler<HTMLButtonElement>;
  buildSharedCharacter: () => Record<string, any>;
  character: Agent;
}

export function ShareAgentOptions({
  isSharing,
  isSharingNotAllowed,
  createShareLink,
  buildSharedCharacter,
  character,
}: ShareAgentOptionsProps) {
  return (
    <div>
      <div className="my-4">
        <div className="grid grid-cols-1 sm:grid-cols-[auto,1fr] gap-4 items-center">
          <ShareOption
            icon={<CloudIcon className="h-5 w-5" />}
            elementID="agents-share-cloud-button"
            disabled={isSharing || isSharingNotAllowed}
            onClick={createShareLink}
            label={<Trans id="Secret Link" />}
            startsLeftOnPhones
          >
            <Trans id="Anyone with the link can import this agent. Files and the avatar image are not included." />
          </ShareOption>
          <ShareOption
            icon={<JsonFileIcon className="h-5 w-5" />}
            elementID="agents-share-download-json-button"
            disabled={isSharing}
            onClick={() => {
              const { deletedAt, syncedAt, lastUsedAt, pinned, type, userTags, ...rest } =
                buildSharedCharacter();
              const json = JSON.stringify(rest);
              const checksum = md5Hash(json);
              clickDownloadLink({
                href:
                  "data:application/json;charset=utf-8," +
                  encodeURIComponent(
                    JSON.stringify({
                      checksum,
                      data: rest,
                    }),
                  ),
                fileName: `${snakeCase(character.title)}.json`,
                attach: false,
              });
            }}
            label={<Trans id="JSON" />}
            startsLeftOnPhones
          >
            <Trans id="Download as a JSON file. Files and the avatar image are not included." />
          </ShareOption>
        </div>
      </div>
    </div>
  );
}
