import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Box } from "../../components/ui/Box.jsx";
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
            <Box
              fill="grayLight"
              padding="4"
              rounded="md"
              overflow="auto"
              preLine
              mono
              className="max-h-[400px]"
            >
              {result.details.result}
            </Box>
          </div>
        ) : null}
      </div>
    </div>
  );
}
