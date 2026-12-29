import { Stack } from "../../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { SearchResultBody, SearchResultHeading } from "./SearchResultDetailsElements.tsx";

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
