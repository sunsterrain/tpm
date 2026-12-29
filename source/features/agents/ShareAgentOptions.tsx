import { clickDownloadLink } from "../../shared/utils/downloadFile.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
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
      <Stack my="4">
        <ResponsiveGrid
          columns={{
            base: 1,
            sm: "[auto,1fr]",
          }}
          gap={4}
          align="center"
        >
          <Row justify="start" justifySm="end">
            <ActionButton
              icon={<CloudIcon className="h-5 w-5" />}
              data-element-id="agents-share-cloud-button"
              disabled={isSharing || isSharingNotAllowed}
              onClick={createShareLink}
              gap="space1"
            >
              <Trans id="WNypG5" /* Secret Link */ />
            </ActionButton>
          </Row>
          <div>
            <Trans
              id="HlMu3W" /* Anyone with the link can import this agent. Files and the avatar image are not included. */
            />
          </div>
          <Row justify="start" justifySm="end">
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
              gap="space1"
            >
              <Trans id="B2Zb_F" /* JSON */ />
            </ActionButton>
          </Row>
          <div>
            <Trans
              id="A-GBJc" /* Download as a JSON file. Files and the avatar image are not included. */
            />
          </div>
        </ResponsiveGrid>
      </Stack>
    </div>
  );
}
