import { getAppStorage } from "../../Storage.jsx";
export async function clearAllStorageEntries() {
  const mapped = (await getAppStorage().entries()).map(
    ([key, entryValue]) => key,
  );
  await getAppStorage().delMany(mapped);
}
