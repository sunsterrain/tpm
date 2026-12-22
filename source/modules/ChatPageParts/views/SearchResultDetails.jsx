import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
export function SearchResultDetails({ result }) {
  return (
    <div>
      <Stack textSize="lg" weight="bold" textAlign="center" mb="4">
        {result.source.name}
      </Stack>
      <div>
        {result.details.result ? (
          <div>
            <Stack my="2" weight="semibold">
              <Trans id="7RHUPf" /* Content: */ />
            </Stack>
            <div className="whitespace-pre-line font-mono bg-gray-100 dark:bg-gray-800 p-4 rounded-md max-h-[400px] overflow-auto">
              {result.details.result}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
