import { providerModels } from "../ProviderCatalog.jsx";
import { builtInModelsPart1 } from "./builtInModelsParts/builtInModelsPart1.jsx";
import { builtInModelsPart2 } from "./builtInModelsParts/builtInModelsPart2.jsx";
import { builtInModelsPart3 } from "./builtInModelsParts/builtInModelsPart3.jsx";
import { builtInModelsPart4 } from "./builtInModelsParts/builtInModelsPart4.jsx";
import { builtInModelsPart5 } from "./builtInModelsParts/builtInModelsPart5.jsx";
import { builtInModelsPart6 } from "./builtInModelsParts/builtInModelsPart6.jsx";
import { builtInModelsPart7 } from "./builtInModelsParts/builtInModelsPart7.jsx";
import { builtInModelsPart8 } from "./builtInModelsParts/builtInModelsPart8.jsx";
import { builtInModelsPart9 } from "./builtInModelsParts/builtInModelsPart9.jsx";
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
