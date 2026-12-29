import { clickDownloadLink } from "../../shared/utils/downloadFile.ts";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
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
          <div className="flex items-center justify-start sm:justify-end">
            <ActionButton
              icon={<CloudIcon className="h-5 w-5" />}
              data-element-id="agents-share-cloud-button"
              disabled={isSharing || isSharingNotAllowed}
              onClick={createShareLink}
              className="space-x-1"
            >
              <Trans id="Secret Link" />
            </ActionButton>
          </div>
          <div>
            <Trans id="Anyone with the link can import this agent. Files and the avatar image are not included." />
          </div>
          <div className="flex items-center justify-start sm:justify-end">
            <ActionButton
              icon={<JsonFileIcon className="h-5 w-5" />}
              data-element-id="agents-share-download-json-button"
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
              className="space-x-1"
            >
              <Trans id="JSON" />
            </ActionButton>
          </div>
          <div>
            <Trans id="Download as a JSON file. Files and the avatar image are not included." />
          </div>
        </div>
      </div>
    </div>
  );
}
