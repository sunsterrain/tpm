import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";

import {
  SearchResultBody,
  SearchResultHeading,
} from "./SearchResultDetailsElements.jsx";
export function SearchResultDetails({ result }) {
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
