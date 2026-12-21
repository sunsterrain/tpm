import { getAppStorage } from "../../Storage.jsx";
export async function clearAllStorageEntries() {
  let mapped = (await getAppStorage().entries()).map(
    ([value2, value3]) => value2,
  );
  await getAppStorage().delMany(mapped);
}
