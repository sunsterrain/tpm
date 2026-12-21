import { tryParseJson, StorageApi, UuidUtilitiesApi } from "../ChatUtilities.jsx";
export const normalizeUserProfiles = async () => {
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useUserProfiles"));
  if (e && Array.isArray(e)) return;
  let t = tryParseJson((0, StorageApi.o)().getItem("TM_useUserProfilePicURL")),
    r = tryParseJson((0, StorageApi.o)().getItem("TM_useUserInformation"));
  t || r ? (0, StorageApi.o)().setItem("TM_useUserProfiles", JSON.stringify([{
    id: (0, UuidUtilitiesApi.f)(),
    picURL: t,
    information: r,
    isCurrent: true
  }])) : (0, StorageApi.o)().setItem("TM_useUserProfiles", JSON.stringify([]));
};
