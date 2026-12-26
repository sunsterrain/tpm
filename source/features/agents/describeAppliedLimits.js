import { handleTagsOrgUserGroups } from "./agentsPageHelpers.js";

/** The usage limits of an agent in words: which limit, who it applies to and their groups. */
export function describeAppliedLimits({ character, limitGroups, orgUserGroups, _ }) {
  return (character.appliedLimits || [])
    .filter((appliedLimit) =>
      limitGroups?.find((limitGroup) => limitGroup.id === appliedLimit.limitGroupID),
    )
    .map((appliedLimit) => {
      const limitGroupName =
        limitGroups.find((limitGroup) => limitGroup.id === appliedLimit.limitGroupID).name ||
        _({
          id: "PDJ-fA" /* Custom rules */,
        });
      const applyForUsers =
        appliedLimit.appliedRule === "include"
          ? _({
              id: "CgnWAt" /* Users in specific groups */,
            })
          : appliedLimit.appliedRule === "exclude"
            ? _({
                id: "dEuLtQ" /* All users except users from specific groups */,
              })
            : _({
                id: "UBpkWM" /* All users */,
              });
      const userGroupNames =
        (orgUserGroups && appliedLimit.userTags
          ? handleTagsOrgUserGroups({
              tags: appliedLimit.userTags,
              orgUserGroups,
            })
          : []
        )
          .map((tag) => tag.name)
          .join(", ") ||
        _({
          id: "EdQY6l" /* None */,
        });
      return {
        ...appliedLimit,
        limitGroup: limitGroupName,
        applyForUsers,
        userGroups: userGroupNames,
      };
    });
}
