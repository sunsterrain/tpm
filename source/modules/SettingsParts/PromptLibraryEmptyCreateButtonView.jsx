import { ThemedButton } from "../ui/ThemedButton.jsx";
import { promptLibraryEmptyActions } from "../Settings.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function PromptLibraryEmptyCreateButtonView({
  canAddNew,
  onAddClick,
  canBrowse,
  onBrowseClick,
}) {
  return (
    <Stack fullWidth className="max-w-md" mx="auto" px="4">
      <Stack textAlign="center" mb="6">
        <Text
          as="h3"
          scale="xl"
          weight="bold"
          className="text-gray-800 dark:text-white"
          mb="2"
        >
          <Trans id="Mr4Pln" />
        </Text>
        <Text as="p" tone="grayMuted" scale="sm">
          <Trans id="WiOE_C" />
        </Text>
      </Stack>
      {canAddNew || canBrowse ? (
        <Stack hidden className="sm:flex" justify="center" gap="2" mb="6">
          {canAddNew ? (
            <ThemedButton
              data-element-id="prompt-library-empty-create-button"
              onClick={onAddClick}
            >
              <Trans id="fqLhAY" />
            </ThemedButton>
          ) : null}
          {canBrowse ? (
            <ThemedButton
              data-element-id="prompt-library-empty-browse-button"
              onClick={onBrowseClick}
              theme="slate"
            >
              <Trans id="YYt3fR" />
            </ThemedButton>
          ) : null}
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
        {promptLibraryEmptyActions.map((promptLibraryEmptyAction, index) => (
          <div
            className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 px-3 py-2.5 flex items-center gap-2"
            key={index}
          >
            <Stack
              layout="row"
              align="center"
              justify="center"
              rounded="lg"
              shrinkNone
              className={`w-7 h-7 bg-gradient-to-br ${promptLibraryEmptyAction.gradient} `}
            >
              <promptLibraryEmptyAction.icon className="w-3.5 h-3.5 text-white" />
            </Stack>
            <Text
              weight="medium"
              className="text-gray-700 dark:text-gray-200"
              scale="sm"
            >
              {promptLibraryEmptyAction.label}
            </Text>
          </div>
        ))}
      </ResponsiveGrid>
    </Stack>
  );
}
