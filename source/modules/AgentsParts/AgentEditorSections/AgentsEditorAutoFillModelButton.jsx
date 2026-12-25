import { ChevronDownIcon } from "../../agents/DynamicContextEndpointEditor.jsx";
import * as HeadlessuiReact5 from "@headlessui/react";
import { Text } from "../../components/ui/Text.jsx";
import "../../Agents.jsx";
import { CheckIcon } from "@heroicons/react/20/solid";
import { Box } from "../../components/ui/Box.jsx";
export function AgentsEditorAutoFillModelButton({ availableModels, modelID }) {
  return (
    <Box position="relative" fitHeight>
      <HeadlessuiReact3
        data-element-id="agents-editor-auto-fill-model-button"
        className="h-fit relative flex gap-1 items-center rounded-e-md border-s border-blue-800 bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700 focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"
      >
        <ChevronDownIcon aria-hidden="true" className="h-4 w-4" />
      </HeadlessuiReact3>
      <HeadlessuiReact4
        data-element-id="agents-editor-auto-fill-model-list"
        transition={true}
        className="absolute z-10 end-0 mt-2 h-52 w-64 overflow-auto rounded-md bg-white dark:bg-gray-800 dark:border-zinc-700 p-1 text-base shadow-lg border focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
      >
        {availableModels.map((model) => (
          <HeadlessuiReact5
            data-element-id="agents-editor-auto-fill-model-item"
            data-element-key={model.id}
            value={model.id}
            className="text-sm group relative cursor-default select-none py-1.5 ps-6 pe-4 text-gray-900 dark:text-white dark:data-[focus]:bg-gray-700 data-[focus]:bg-gray-100 rounded-md transition-all"
            key={model.id}
          >
            <Text
              block
              truncate
              weight="normal"
              className="group-data-[selected]:font-semibold"
            >
              {model.title}
            </Text>
            {model.id === modelID ? (
              <Text
                layout="row"
                tone="accentLight"
                position="absolute"
                edges="row"
                ps="1.5"
                insetTo="start"
              >
                <CheckIcon aria-hidden="true" className="h-4 w-4" />
              </Text>
            ) : null}
          </HeadlessuiReact5>
        ))}
      </HeadlessuiReact4>
    </Box>
  );
}
