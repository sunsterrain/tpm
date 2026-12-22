import { ThemedButton } from "../ui/ThemedButton.jsx";
import { emptyCreateButtonOptions } from "../Agents.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function AgentsEmptyCreateButton({ canAddNew, onCreateClick }) {
  return (
    <CenteredRow>
      <Stack fullWidth className="max-w-lg" mx="auto" px="4">
        <Stack textAlign="center" mb="6">
          <Heading
            level={3}
            scale="xl"
            weight="bold"
            className="text-gray-800 dark:text-white"
            mb="2"
          >
            <Trans id="fdrxqc" /* No agents yet */ />
          </Heading>
          <Paragraph tone="grayMuted" scale="sm">
            <Trans
              id="Ke-qqv" /* Create your first AI agent for specialized tasks and customizations */
            />
          </Paragraph>
        </Stack>
        {canAddNew ? (
          <Stack hidden className="sm:flex" justify="center" mt="10" mb="20">
            <ThemedButton
              data-element-id="agents-empty-create-button"
              onClick={onCreateClick}
              size="lg"
            >
              <Trans id="LBTNP2" /* Create your first AI agent */ />
            </ThemedButton>
          </Stack>
        ) : null}
        <ResponsiveGrid
          columns={{
            base: 1,
            sm: 2,
          }}
          gap={2}
          mt="20"
        >
          {emptyCreateButtonOptions.map((emptyCreateButtonOption, index) => (
            <div
              className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 px-3 py-2.5 flex items-center gap-2"
              key={index}
            >
              <CenteredRow
                rounded="lg"
                shrinkNone
                className={`w-7 h-7 bg-gradient-to-br ${emptyCreateButtonOption.gradient} `}
              >
                <emptyCreateButtonOption.icon className="w-3.5 h-3.5 text-white" />
              </CenteredRow>
              <Text
                weight="medium"
                className="text-gray-700 dark:text-gray-200"
                scale="sm"
              >
                {emptyCreateButtonOption.label}
              </Text>
            </div>
          ))}
        </ResponsiveGrid>
      </Stack>
    </CenteredRow>
  );
}
