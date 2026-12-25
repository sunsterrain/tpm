import { providerModels } from "../providers/providerModels.js";
import { builtInModelsPart1 } from "./catalog/builtInModelsPart1.js";
import { builtInModelsPart2 } from "./catalog/builtInModelsPart2.js";
import { builtInModelsPart3 } from "./catalog/builtInModelsPart3.js";
import { builtInModelsPart4 } from "./catalog/builtInModelsPart4.js";
import { builtInModelsPart5 } from "./catalog/builtInModelsPart5.js";
import { builtInModelsPart6 } from "./catalog/builtInModelsPart6.js";
import { builtInModelsPart7 } from "./catalog/builtInModelsPart7.js";
import { builtInModelsPart8 } from "./catalog/builtInModelsPart8.js";
import { builtInModelsPart9 } from "./catalog/builtInModelsPart9.js";

export function createBuiltInModels() {
  return {
    ...builtInModelsPart1(),
    ...builtInModelsPart2(),
    ...builtInModelsPart3(),
    ...builtInModelsPart4(),
    ...builtInModelsPart5(),
    ...builtInModelsPart6(),
    ...builtInModelsPart7(),
    ...builtInModelsPart8(),
    ...builtInModelsPart9(),
    ...Object.fromEntries(
      providerModels.map((providerModel) => [providerModel.id, providerModel]),
    ),
  };
}
