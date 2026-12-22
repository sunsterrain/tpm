import { ThemedButton } from "../ui/ThemedButton.jsx";
import { emptyCreateButtonOptions } from "../Agents.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function AgentsEmptyCreateButtonView({ canAddNew, onCreateClick }) {
  return (
    <Stack layout="row" align="center" justify="center">
      <Stack fullWidth className="max-w-lg" mx="auto" px="4">
        <Stack textAlign="center" mb="6">
          <Text
            as="h3"
            scale="xl"
            weight="bold"
            className="text-gray-800 dark:text-white"
            mb="2"
          >
            <Trans id="fdrxqc" />
          </Text>
          <Text as="p" tone="grayMuted" scale="sm">
            <Trans id="Ke-qqv" />
          </Text>
        </Stack>
        {canAddNew ? (
          <Stack hidden className="sm:flex" justify="center" mt="10" mb="20">
            <ThemedButton
              data-element-id="agents-empty-create-button"
              onClick={onCreateClick}
              size="lg"
            >
              <Trans id="LBTNP2" />
            </ThemedButton>
          </Stack>
        ) : null}
        <Stack layout="grid" columns="1" columnsSm="2" gap="2" mt="20">
          {emptyCreateButtonOptions.map((emptyCreateButtonOption, index) => (
            <div
              className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 px-3 py-2.5 flex items-center gap-2"
              key={index}
            >
              <div
                className={`w-7 h-7 rounded-lg bg-gradient-to-br ${emptyCreateButtonOption.gradient} flex items-center justify-center flex-shrink-0`}
              >
                <emptyCreateButtonOption.icon className="w-3.5 h-3.5 text-white" />
              </div>
              <Text
                weight="medium"
                className="text-gray-700 dark:text-gray-200"
                scale="sm"
              >
                {emptyCreateButtonOption.label}
              </Text>
            </div>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
}
