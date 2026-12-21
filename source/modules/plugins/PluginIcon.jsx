import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import { OpenPackageIcon } from "../icons/OpenPackageIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ModularGridIconApi as ModularGridIconApiImport } from "../icons/ModularGridIcon.jsx";
import { BookIconApi as BookIconApiImport } from "../icons/BookIcon.jsx";
import { OpenPackageIconApi as OpenPackageIconApiImport } from "../icons/OpenPackageIcon.jsx";
import { HammerIconApi as HammerIconApiImport } from "../icons/HammerIcon.jsx";
import { SparkleHexagonIconApi as SparkleHexagonIconApiImport } from "../icons/SparkleHexagonIcon.jsx";
import { ChatStorageSection15 as ChatStorageSection15Import } from "../ChatStorage.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "../agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection5 as MemoryCommandRuntimeSection5Import } from "../agents/MemoryCommandRuntime.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "../ChatUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let PluginIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  ModularGridIconApi = ModularGridIconApiImport,
  BookIconApi = BookIconApiImport,
  OpenPackageIconApi = OpenPackageIconApiImport,
  HammerIconApi = HammerIconApiImport,
  SparkleHexagonIconApi = SparkleHexagonIconApiImport,
  ChatStorageSection15 = ChatStorageSection15Import,
  ApplicationConstantsApi = ApplicationConstantsApiImport;
MemoryCommandRuntimeApiImport;
var MemoryCommandRuntimeSection5 = MemoryCommandRuntimeSection5Import,
  ChatUtilitiesSection1 = ChatUtilitiesSection1Import,
  ToolboxSection6 = ToolboxSection6Import,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
PluginIconApi = {
  f: function ({
    plugin,
    size = "small",
    className
  }) {
    return <div className={{
      "extra-small": "w-[18px] h-[18px] text-sm",
      small: "w-4 h-4 text-base",
      regular: "w-6 h-6 text-xl",
      medium: "w-8 h-8 text-2xl",
      size6: "w-6 h-6 text-lg"
    }[size] + " align-middle inline-flex items-center justify-center text-center"}>
        {plugin?.iconURL ? <img src={plugin.iconURL} className={(0, ChatUtilitiesApi.joinClassNames)("w-full h-full rounded object-contain", plugin.iconURL?.endsWith(".svg") ? "dark:invert " : "")} /> : plugin?.emoji ? <span>{plugin?.emoji}</span> : (0, ChatUtilitiesSection1.Z)(plugin) || plugin?.id === ChatUtilitiesSection1.s ? <SparkleHexagonIcon className={"w-full h-full"} /> : plugin?.id === MemoryCommandRuntimeSection5.V ? <BookIcon className={"w-full h-full"} /> : plugin?.id === ApplicationConstantsApi.w ? <ChatStorageSection15.f className={"w-full h-full"} /> : plugin?.id === ToolboxSection6.f.id ? <OpenPackageIcon className={"w-full h-full"} /> : plugin?.mcpDetails?.generated ? <HammerIcon className={"w-7 h-7"} /> : <ModularGridIcon className={"w-4 h-4"} />}
      </div>;
  }
};
export { PluginIconApi };
