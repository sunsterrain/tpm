import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { SIGN_IN_REQUIRED_CODE } from "../agents/skillArchiveUtilitiesHelpers.ts";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { PLUGIN_TYPE_SKILL } from "../agents/skills.ts";
import BuiltInPluginCatalog from "./catalog/BuiltInPluginCatalog.ts";
import { Column } from "../../shared/ui/Column.tsx";
import { PluginsManagerSkillSignInButton } from "./PluginManagerElements.tsx";

interface ShowPluginInstallErrorInput {
  error: any;
  loadingToastID: string | null;
  onSignInRequired: ((...args: any[]) => void) | null | undefined;
}

function showPluginInstallError({
  error,
  loadingToastID,
  onSignInRequired,
}: ShowPluginInstallErrorInput) {
  const userMessage =
    error?.userMessage ||
    error?.message ||
    i18n._({
      id: "ruPS0I" /* Failed to install. Please try again. */,
    });
  if (error?.code !== SIGN_IN_REQUIRED_CODE || typeof onSignInRequired != "function")
    return loadingToastID
      ? toast.error(userMessage, {
          id: loadingToastID,
        })
      : toast.error(userMessage);
  const toastID = loadingToastID || "skill-install-sign-in-required";
  toast.error(
    <Column align="start" gap="3">
      <div>{userMessage}</div>
      <PluginsManagerSkillSignInButton
        data-element-id="plugins-manager-skill-sign-in-button"
        type="button"
        onClick={() => {
          toast.dismiss(toastID);
          onSignInRequired();
        }}
      >
        <Trans id="ODLze2" /* Sign in to Cloud Sync */ />
      </PluginsManagerSkillSignInButton>
    </Column>,
    {
      id: toastID,
      duration: 10_000,
    },
  );
}

/**
 * Returns a function that installs plugins from the built-in catalogue and reports skills in a
 * toast. It gives back the new plugins, or `null` when installing failed.
 */
export function usePluginInstaller() {
  const { installBuiltInPlugins } = useAvailablePlugins();
  return async (
    pluginUUIDs: string[],
    {
      onSignInRequired,
      throwOnError = false,
    }: { onSignInRequired?: () => void; throwOnError?: boolean } = {},
  ) => {
    const skillCount = BuiltInPluginCatalog.filter(
      (item) => pluginUUIDs.includes(item.uuid) && item.pluginType === PLUGIN_TYPE_SKILL,
    ).length;
    const loadingToastID =
      skillCount > 0
        ? toast.loading(
            skillCount > 1
              ? i18n._({
                  id: "_Lm3RO" /* Installing {skillCount} skills… */,
                  values: {
                    skillCount,
                  },
                })
              : i18n._({
                  id: "ETSnTt" /* Installing skill… */,
                }),
          )
        : null;
    let newPlugins = [];
    try {
      newPlugins = await installBuiltInPlugins(pluginUUIDs);
    } catch (error) {
      console.error("Failed to install plugin", error);
      showPluginInstallError({
        error,
        loadingToastID,
        onSignInRequired,
      });
      if (throwOnError) throw error;
      return null;
    }
    if (loadingToastID) {
      toast.success(
        skillCount > 1
          ? i18n._({
              id: "kTdqlS" /* {skillCount} skills installed. */,
              values: {
                skillCount,
              },
            })
          : i18n._({
              id: "eoMfA7" /* Skill installed. */,
            }),
        {
          id: loadingToastID,
        },
      );
    }
    return newPlugins;
  };
}
