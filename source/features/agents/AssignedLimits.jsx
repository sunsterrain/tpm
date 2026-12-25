import { AssignedLimitItem } from "./AssignedLimitItem.jsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { resetEmptyExcludeRule } from "./agentsPageHelpers.js";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { PlusSolidIcon } from "../../shared/icons/PlusSolidIcon.jsx";

import { isNamedLimitGroup, getNextRulesetName } from "../account/UsageLimitUtilities.js";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";
import { AdminLimitsRulesetForm } from "./AdminLimitsRulesetForm.jsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";

import { Stack } from "../../shared/ui/Stack.jsx";

import { LinkButton } from "../../shared/ui/LinkButton.jsx";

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
}) {
  const { i18n, _ } = useLingui();
  const [group, setGroup] = useState(false);
  const [limitGroups, setLimitGroups] = useState([]);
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
      setErrorMessage(somethingWentWrongMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleLimitsFetching = useCallback(async () => {
    try {
      onLimitsFetching?.();
      setIsSaved(true);
      setErrorMessage("");
      const uRLSearchParams = new URLSearchParams({
        entity: entity || "",
        entityID: entityID || "",
      });
      const fetchedLimits = (
        await fetch(`/api/hosted/entity-limits?${uRLSearchParams.toString()}`).then((response) =>
          response.json(),
        )
      ).map(resetEmptyExcludeRule);
      setLimits(fetchedLimits);
      onLimitsFetched?.(fetchedLimits);
    } catch (error) {
      setErrorMessage(somethingWentWrongMessage);
    } finally {
      setIsSaved(false);
    }
  }, []);
  const updateLimits = useCallback(
    (eventID) => {
      setLimits((previousLimits) => [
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
                data-element-id="admin-limits-assigned-limit-add-button"
                disabled={isLoading || disabled}
                onClick={() => {
                  if (limitGroups.some(isNamedLimitGroup)) {
                    updateLimits();
                  } else {
                    setGroup({
                      name: getNextRulesetName(limitGroups),
                      rules: [],
                    });
                  }
                }}
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <PlusSolidIcon className="w-4 h-4" />
                <span>
                  <Trans id="qtYf-J" /* Add Limit */ />
                </span>
              </LinkButton>
            </div>
          </Stack>
        )}
      </div>
      <AppDialog
        data-element-id="admin-limits-assigned-limit-new-ruleset-dialog"
        open={!!group}
        setOpen={() => {
          setGroup(null);
        }}
        size="3xl"
        showCloseButton={false}
      >
        {group && (
          <AdminLimitsRulesetForm
            group={group}
            onSaved={(event) => {
              loadLimits();
              setGroup(null);
              if (group.forLimitID) {
                setLimits((previousLimits) =>
                  previousLimits.map((previousLimit) =>
                    previousLimit.id !== group.forLimitID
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
              setGroup(null);
            }}
            className="!border-none !shadow-none !p-0"
          />
        )}
      </AppDialog>
    </>
  );
}
