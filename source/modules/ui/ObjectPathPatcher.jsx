class InvalidPathError extends Error {}
const patchObjectAtPath = ({ object, path, patch }) => {
  let value2;
  if (!object || !path?.length || typeof patch != "function") return false;
  const pathEntry = path[path.length - 1];
  const sliced = path.slice(0, path.length - 1);
  try {
    value2 = ((value3, value4) => {
      let value5 = value3;
      for (let index = 0; index < value4.length; index++) {
        const value4Entry = value4[index];
        if (!value5?.[value4Entry])
          throw new InvalidPathError(
            "Invalid path, cannot resolve: " +
              value4.slice(0, index + 1).join("."),
          );
        value5 = value5[value4Entry];
      }
      return value5;
    })(object, sliced);
  } catch (error) {
    if (error instanceof InvalidPathError) {
      console.error(error.message, sliced);
      value2 = null;
    } else throw error;
  }
  if (!value2) {
    console.error("Invalid property path at path:", sliced);
    return false;
  }
  const value2Entry = value2[pathEntry];
  const patchResult = patch(value2Entry) || {};
  value2[pathEntry] = {
    ...value2Entry,
    ...patchResult,
  };
  return true;
};
export const ObjectPathPatcher = patchObjectAtPath;
