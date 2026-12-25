import { Stack } from "../../shared/ui/Stack.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { CloudIcon } from "../../shared/icons/CloudIcon.jsx";
import { Trans } from "@lingui/react";
import { md5Hash } from "../../shared/utils/encryption.js";
import snakeCase from "lodash/snakeCase";
import { JsonFileIcon } from "../../shared/icons/JsonFileIcon.jsx";

export function ShareAgentOptions({
  isSharing,
  isSharingNotAllowed,
  createShareLink,
  buildSharedCharacter,
  character,
}) {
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
              data-element-id="agents-share-cloud-button"
              disabled={isSharing || isSharingNotAllowed}
              onClick={createShareLink}
              gap="space1"
            >
              <CloudIcon className="h-5 w-5" />
              <span>
                <Trans id="WNypG5" /* Secret Link */ />
              </span>
            </ActionButton>
          </Row>
          <div>
            <Trans
              id="HlMu3W" /* Anyone with the link can import this agent. Files and the avatar image are not included. */
            />
          </div>
          <Row justify="start" justifySm="end">
            <ActionButton
              data-element-id="agents-share-download-json-button"
              disabled={isSharing}
              onClick={() => {
                const downloadLink = window.document.createElement("a");
                const { deletedAt, syncedAt, lastUsedAt, pinned, type, userTags, ...rest } =
                  buildSharedCharacter();
                const json = JSON.stringify(rest);
                const checksum = md5Hash(json);
                downloadLink.setAttribute(
                  "href",
                  "data:application/json;charset=utf-8," +
                    encodeURIComponent(
                      JSON.stringify({
                        checksum,
                        data: rest,
                      }),
                    ),
                );
                downloadLink.setAttribute("download", `${snakeCase(character.title)}.json`);
                downloadLink.click();
              }}
              gap="space1"
            >
              <JsonFileIcon className="h-5 w-5" />
              <span>
                <Trans id="B2Zb_F" /* JSON */ />
              </span>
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
