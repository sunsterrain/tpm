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
      CoreI18n._("{0, plural, one {# chat} other {# chats}}", {
        0: allData.chats.length,
      }),
    );
  }
  if (importedAttachments.length > 0) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# attachment} other {# attachments}}", {
        0: importedAttachments.length,
      }),
    );
  }
  if (allData.userPrompts?.length) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# prompt} other {# prompts}}", {
        0: allData.userPrompts.length,
      }),
    );
  }
  if (allData.userCharacters?.length) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# AI agent} other {# AI agents}}", {
        0: allData.userCharacters.length,
      }),
    );
  }
  if (allData.installedPlugins?.length) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# plugin} other {# plugins}}", {
        0: allData.installedPlugins.length,
      }),
    );
  }
  if (allData.customModels?.length) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# custom model} other {# custom models}}", {
        0: allData.customModels.length,
      }),
    );
  }
  if (allData.folders?.length) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# folder} other {# folders}}", {
        0: allData.folders.length,
      }),
    );
  }
  if (allData.userProfiles?.length) {
    summaryParts.push(
      CoreI18n._("{0, plural, one {# profile} other {# profiles}}", {
        0: allData.userProfiles.length,
      }),
    );
  }
  return;
  [
    CoreI18n._("Imported {0}", {
      0: summaryParts.join(", "),
    }),
    failedItems?.length &&
      CoreI18n._("Skipped {0} chats due to an unsupported format", {
        0: failedItems.length,
      }),
    CoreI18n._("The app will restart now."),
  ]
    .filter(Boolean)
    .join(". ");
}
