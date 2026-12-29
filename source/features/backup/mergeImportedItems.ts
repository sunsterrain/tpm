import { migrateUserProfileAPIKeys } from "../../services/storage/legacyStorage.ts";

/** Adds imported items to the current ones; an imported item replaces a current one with the same id. */
export function mergeByID(currentItems: any[] | null, importedItems: any[], idKey = "id") {
  const itemsByID: Record<string, any> = {};
  currentItems!.forEach((item) => {
    itemsByID[item[idKey]] = item;
  });
  importedItems.forEach((item) => {
    itemsByID[item[idKey]] = item;
  });
  return Object.values(itemsByID);
}

/** Merges profiles; the profile in use stays the current one. */
export function mergeImportedProfiles(
  currentProfiles: Record<string, any>[],
  importedProfiles: any[],
) {
  let currentProfile: any;
  const { userProfiles } = migrateUserProfileAPIKeys(importedProfiles);
  const profilesByID: Record<string, any> = {};
  currentProfiles.forEach((existingProfile) => {
    profilesByID[existingProfile.id] = existingProfile;
    if (existingProfile.isCurrent) {
      currentProfile = existingProfile;
    }
  });
  userProfiles.forEach((userProfile) => {
    profilesByID[userProfile.id] = userProfile;
  });
  if (currentProfile) {
    profilesByID[currentProfile.id].isCurrent = true;
  }
  return Object.values(profilesByID);
}
