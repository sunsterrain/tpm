import type { ComponentProps } from "react";
import { Trans } from "@lingui/react";

function SearchResultBody(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-auto whitespace-pre-line font-mono max-h-[400px]"
      {...props}
    />
  );
}

export function SearchResultDetails({ result }: { result: any }) {
  return (
    <div>
      <div className="text-lg font-bold text-center mb-4">{result.source.name}</div>
      <div>
        {result.details.result ? (
          <div>
            <div className="my-2 font-semibold">
              <Trans id="Content:" />
            </div>
            <SearchResultBody>{result.details.result}</SearchResultBody>
          </div>
        ) : null}
      </div>
    </div>
  );
}
