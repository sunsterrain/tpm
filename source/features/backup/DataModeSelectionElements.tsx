import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { Radio, RadioGroup } from "@headlessui/react";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

type DataModeListRadioGroupProps = Omit<ComponentProps<typeof RadioGroup>, "onChange"> & {
  onChange?: (...args: any[]) => void;
};

export function DataModeListRadioGroup(props: DataModeListRadioGroupProps) {
  return (
    <RadioGroup className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4" {...props} />
  );
}

export function DataModeItemRadio(props: ComponentProps<typeof Radio>) {
  return (
    <Radio
      className="group relative flex cursor-pointer rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm focus:outline-none data-[focus]:border-blue-600 data-[focus]:ring-2 data-[focus]:ring-blue-600"
      {...props}
    />
  );
}

export function DataModeTitle(props: TextProps) {
  return <Text layout="rowStart" gap="2" scale="sm" weight="medium" tone="grayStrong" {...props} />;
}

export function RecommendedText(props: TextProps) {
  return <Text scale="xs" weight="semibold" mt="1" tone="accentLight" {...props} />;
}

export function AvailableOnThisDeviceText(props: TextProps) {
  return <Text scale="xs" weight="semibold" mt="1" tone="warning" {...props} />;
}

export function DataModeCheckIcon(props: { "aria-hidden"?: boolean | "true" | "false" }) {
  return (
    <CheckCircleIcon
      className="h-5 w-5 text-blue-500 [.group:not([data-checked])_&]:invisible"
      {...props}
    />
  );
}

export function DataModeOutline(props: TextProps) {
  return (
    <Text
      rounded="lg"
      position="absolute"
      line="transparent"
      clickThrough
      className="-inset-px border-2 group-data-[focus]:border group-data-[checked]:border-blue-600"
      {...props}
    />
  );
}
