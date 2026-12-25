class InvalidPathError extends Error {}
const patchObjectAtPath = ({ object: rootObject, path, patch }) => {
  let targetObject;
  if (!rootObject || !path?.length || typeof patch != "function") return false;
  const pathEntry = path[path.length - 1];
  const sliced = path.slice(0, path.length - 1);
  try {
    targetObject = ((startObject, parentPath) => {
      let currentObject = startObject;
      for (let index = 0; index < parentPath.length; index++) {
        const parentPathEntry = parentPath[index];
        if (!currentObject?.[parentPathEntry])
          throw new InvalidPathError(
            "Invalid path, cannot resolve: " +
              parentPath.slice(0, index + 1).join("."),
          );
        currentObject = currentObject[parentPathEntry];
      }
      return currentObject;
    })(rootObject, sliced);
  } catch (error) {
    if (error instanceof InvalidPathError) {
      console.error(error.message, sliced);
      targetObject = null;
    } else throw error;
  }
  if (!targetObject) {
    console.error("Invalid property path at path:", sliced);
    return false;
  }
  const targetObjectEntry = targetObject[pathEntry];
  const patchResult = patch(targetObjectEntry) || {};
  targetObject[pathEntry] = {
    ...targetObjectEntry,
    ...patchResult,
  };
  return true;
};
export const ObjectPathPatcher = patchObjectAtPath;
