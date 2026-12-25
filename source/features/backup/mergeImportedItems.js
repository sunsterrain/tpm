import { migrateUserProfileAPIKeys } from "../../services/storage/legacyStorage.js";

/** Adds imported items to the current ones; an imported item replaces a current one with the same id. */
export function mergeByID(currentItems, importedItems, idKey = "id") {
  const itemsByID = {};
  currentItems.forEach((item) => {
    itemsByID[item[idKey]] = item;
  });
  importedItems.forEach((item) => {
    itemsByID[item[idKey]] = item;
  });
  return Object.values(itemsByID);
}

/** Merges profiles; the profile in use stays the current one. */
export function mergeImportedProfiles(currentProfiles, importedProfiles) {
  let currentProfile;
  const { userProfiles } = migrateUserProfileAPIKeys(importedProfiles);
  const profilesByID = {};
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
