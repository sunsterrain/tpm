import type { Chat } from "../types";
type PropertyPath = Array<string | number>;

class InvalidPathError extends Error {}

function resolveParentObject(startObject: any, parentPath: PropertyPath) {
  let currentObject = startObject;
  for (let index = 0; index < parentPath.length; index++) {
    const parentPathEntry = parentPath[index];
    if (!currentObject?.[parentPathEntry])
      throw new InvalidPathError(
        "Invalid path, cannot resolve: " + parentPath.slice(0, index + 1).join("."),
      );
    currentObject = currentObject[parentPathEntry];
  }
  return currentObject;
}

const patchObjectAtPath = ({
  object: rootObject,
  path,
  patch,
}: {
  object: Chat | null | undefined;
  path: PropertyPath;
  /** Returns the fields to change on the value found at `path`. */
  patch: (current: any) => object | null | undefined;
}): boolean => {
  let targetObject;
  if (!rootObject || !path?.length || typeof patch != "function") return false;
  const pathEntry = path[path.length - 1];
  const parentPath = path.slice(0, path.length - 1);
  try {
    targetObject = resolveParentObject(rootObject, parentPath);
  } catch (error) {
    if (error instanceof InvalidPathError) {
      console.error(error.message, parentPath);
      targetObject = null;
    } else throw error;
  }
  if (!targetObject) {
    console.error("Invalid property path at path:", parentPath);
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
