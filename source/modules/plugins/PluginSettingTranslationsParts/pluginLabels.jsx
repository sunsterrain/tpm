import { pluginLabelsPart1 } from "./pluginLabelsParts/pluginLabelsPart1.jsx";
import { pluginLabelsPart2 } from "./pluginLabelsParts/pluginLabelsPart2.jsx";
import { pluginLabelsPart3 } from "./pluginLabelsParts/pluginLabelsPart3.jsx";
export function createPluginLabels() {
  return {
    ...pluginLabelsPart1(),
    ...pluginLabelsPart2(),
    ...pluginLabelsPart3(),
  };
}
