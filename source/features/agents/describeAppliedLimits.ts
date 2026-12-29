import type { Agent, Translate } from "../../shared/types";
import { nameUserGroupTags } from "./agentsPageHelpers.ts";

/** The usage limits of an agent in words: which limit, who it applies to and their groups. */
export function describeAppliedLimits({
  character,
  limitGroups,
  orgUserGroups,
  translate,
}: {
  character: Agent;
  limitGroups: any[] | undefined;
  orgUserGroups: any[] | undefined;
  translate: Translate;
}) {
  return (character.appliedLimits || [])
    .filter((appliedLimit) =>
      limitGroups?.find((limitGroup) => limitGroup.id === appliedLimit.limitGroupID),
    )
    .map((appliedLimit) => {
      const limitGroupName =
        limitGroups!.find((limitGroup) => limitGroup.id === appliedLimit.limitGroupID).name ||
        translate("Custom rules");
      const applyForUsers =
        appliedLimit.appliedRule === "include"
          ? translate("Users in specific groups")
          : appliedLimit.appliedRule === "exclude"
            ? translate(" All users except users from specific groups")
            : translate("All users");
      const userGroupNames =
        (orgUserGroups && appliedLimit.userTags
          ? nameUserGroupTags({
              tags: appliedLimit.userTags,
              orgUserGroups,
            })
          : []
        )
          .map((tag) => tag.name)
          .join(", ") || translate("None");
      return {
        ...appliedLimit,
        limitGroup: limitGroupName,
        applyForUsers,
        userGroups: userGroupNames,
      };
    });
}
