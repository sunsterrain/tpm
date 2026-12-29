import type { ImportedData } from "../../shared/types";
import { i18n as CoreI18n } from "@lingui/core";

/** The sentence shown when an import is done: what was imported and what was skipped. */
export function describeImportedData(
  allData: ImportedData,
  importedAttachments: any[],
  failedItems: any[],
) {
  const summaryParts = [];
  if (allData.chats?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "iwKytO" /* {0} chats */,
        values: {
          0: allData.chats.length,
        },
      }),
    );
  }
  if (importedAttachments.length > 0) {
    summaryParts.push(
      CoreI18n._({
        id: "d4zItk" /* {0} attachments */,
        values: {
          0: importedAttachments.length,
        },
      }),
    );
  }
  if (allData.userPrompts?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "83la_n" /* {0} prompts */,
        values: {
          0: allData.userPrompts.length,
        },
      }),
    );
  }
  if (allData.userCharacters?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "5AxCxL" /* {0} AI agents */,
        values: {
          0: allData.userCharacters.length,
        },
      }),
    );
  }
  if (allData.installedPlugins?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "yxF19Y" /* {0} plugins */,
        values: {
          0: allData.installedPlugins.length,
        },
      }),
    );
  }
  if (allData.customModels?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "ao4ihU" /* {0} custom models */,
        values: {
          0: allData.customModels.length,
        },
      }),
    );
  }
  if (allData.folders?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "Ftz_t9" /* {0} folders */,
        values: {
          0: allData.folders.length,
        },
      }),
    );
  }
  if (allData.userProfiles?.length) {
    summaryParts.push(
      CoreI18n._({
        id: "WngjJs" /* {0} profiles */,
        values: {
          0: allData.userProfiles.length,
        },
      }),
    );
  }
  return;
  [
    CoreI18n._({
      id: "Bbn1qh" /* Imported {0} */,
      values: {
        0: summaryParts.join(", "),
      },
    }),
    failedItems?.length &&
      CoreI18n._({
        id: "CoiZM-" /* Skipped {0} chats due to an unsupported format */,
        values: {
          0: failedItems.length,
        },
      }),
    CoreI18n._({
      id: "gqbLFw" /* The app will restart now. */,
    }),
  ]
    .filter(Boolean)
    .join(". ");
}
