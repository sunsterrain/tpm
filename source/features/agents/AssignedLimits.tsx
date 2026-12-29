import type { UsageLimitRule } from "../../shared/types";
import { AssignedLimitItem } from "./AssignedLimitItem.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { resetEmptyExcludeRule } from "./agentsPageHelpers.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { PlusSolidIcon } from "../../shared/icons/libraryIcons.ts";

import { isNamedLimitGroup, getNextRulesetName } from "../account/UsageLimitUtilities.ts";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";
import { AdminLimitsRulesetForm } from "./AdminLimitsRulesetForm.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";

import { Stack } from "../../shared/ui/Stack.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

interface AssignedLimitsProps {
  limits: UsageLimitRule[];
  setLimits: (
    fetchedLimits:
      | ((previousLimits: UsageLimitRule[]) => any[])
      | ((previousLimits: UsageLimitRule[]) => any)
      | ((previousLimits: UsageLimitRule[]) => any[]),
  ) => void;
  disabled: boolean;
  orgUserGroups: any[];
  entity: string;
  entityID: string;
  isNewEntity: boolean;
  onLimitsFetching: () => void;
  onLimitsFetched: (event: any) => void;
}

export function AssignedLimits({
  limits,
  setLimits,
  disabled,
  orgUserGroups,
  entity,
  entityID,
  isNewEntity,
  onLimitsFetching,
  onLimitsFetched,
}: AssignedLimitsProps) {
  const { i18n, _ } = useLingui();
  const [group, setGroup] = useState(false);
  const [limitGroups, setLimitGroups] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const loadLimits = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const response = await fetch("/api/hosted/limit-groups").then((response) => response.json());
      setLimitGroups(response);
    } catch (error) {
      setErrorMessage(somethingWentWrongMessage as any);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleLimitsFetching = useCallback(async () => {
    try {
      onLimitsFetching?.();
      setIsSaved(true);
      setErrorMessage("");
      const urlSearchParams = new URLSearchParams({
        entity: entity || "",
        entityID: entityID || "",
      });
      const fetchedLimits = (
        await fetch(`/api/hosted/entity-limits?${urlSearchParams.toString()}`).then((response) =>
          response.json(),
        )
      ).map(resetEmptyExcludeRule);
      setLimits(fetchedLimits);
      onLimitsFetched?.(fetchedLimits);
    } catch (error) {
      setErrorMessage(somethingWentWrongMessage as any);
    } finally {
      setIsSaved(false);
    }
  }, []);
  const updateLimits = useCallback(
    (eventID?: boolean) => {
      setLimits((previousLimits: UsageLimitRule[]) => [
        ...previousLimits,
        {
          id: uuidv4(),
          limitGroupID: eventID || limitGroups.find(isNamedLimitGroup).id,
          appliedRule: "all",
          userTags: [],
        },
      ]);
    },
    [limitGroups],
  );
  useEffect(() => {
    loadLimits();
    if (!isNewEntity) {
      handleLimitsFetching();
    }
  }, [loadLimits]);
  return (
    <>
      <div>
        {errorMessage ? (
          <ErrorMessage mt="2"> {i18n._(errorMessage)}</ErrorMessage>
        ) : isSaved ? (
          <Stack mt="2">
            <LoadingSpinner />
          </Stack>
        ) : (
          <Stack space="4">
            {limits.length > 0 && (
              <AssignedLimitItem
                limits={limits}
                isLoading={isLoading}
                disabled={disabled}
                setLimits={setLimits}
                setGroup={setGroup}
                limitGroups={limitGroups}
                orgUserGroups={orgUserGroups}
              />
            )}
            <div>
              <LinkButton
                icon={<PlusSolidIcon className="w-4 h-4" />}
                data-element-id="admin-limits-assigned-limit-add-button"
                disabled={isLoading || disabled}
                onClick={() => {
                  if (limitGroups.some(isNamedLimitGroup)) {
                    updateLimits();
                  } else {
                    (setGroup as any)({
                      name: getNextRulesetName(limitGroups),
                      rules: [],
                    });
                  }
                }}
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <Trans id="qtYf-J" /* Add Limit */ />
              </LinkButton>
            </div>
          </Stack>
        )}
      </div>
      <AppDialog
        data-element-id="admin-limits-assigned-limit-new-ruleset-dialog"
        open={!!group}
        setOpen={() => {
          setGroup(null as any);
        }}
        size="3xl"
        showCloseButton={false}
      >
        {group && (
          <AdminLimitsRulesetForm
            group={group}
            onSaved={(event) => {
              loadLimits();
              setGroup(null as any);
              if ((group as any).forLimitID) {
                setLimits((previousLimits: UsageLimitRule[]) =>
                  previousLimits.map((previousLimit: any) =>
                    previousLimit.id !== (group as any).forLimitID
                      ? previousLimit
                      : {
                          ...previousLimit,
                          limitGroupID: event.id,
                        },
                  ),
                );
              } else {
                updateLimits(event.id);
              }
            }}
            onCancel={() => {
              setGroup(null as any);
            }}
            className="!border-none !shadow-none !p-0"
          />
        )}
      </AppDialog>
    </>
  );
}
