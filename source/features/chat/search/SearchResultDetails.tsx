import { Stack } from "../../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function SearchResultHeading(props: StackProps) {
  return <Stack textSize="lg" weight="bold" textAlign="center" mb="4" {...props} />;
}

function SearchResultBody(props: StackProps) {
  return (
    <Box
      fill="grayLight"
      padding="4"
      rounded="md"
      overflow="auto"
      preLine
      mono
      className="max-h-[400px]"
      {...props}
    />
  );
}

export function SearchResultDetails({ result }: { result: any }) {
  return (
    <div>
      <SearchResultHeading>{result.source.name}</SearchResultHeading>
      <div>
        {result.details.result ? (
          <div>
            <Stack my="2" weight="semibold">
              <Trans id="7RHUPf" /* Content: */ />
            </Stack>
            <SearchResultBody>{result.details.result}</SearchResultBody>
          </div>
        ) : null}
      </div>
    </div>
  );
}
