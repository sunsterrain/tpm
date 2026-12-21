import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { modelSectionHeadingClasses } from "../../Models.jsx";
import { HelpCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { providerToolDefinitions } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export function renderCustomModelCapabilitiesAutoCheckCheckbox({
  enabled2,
  setEnabled2,
  locked,
  Z,
  tD,
  eR,
  ez,
  tu,
  eB,
  eW,
  eT,
  eD,
  eP,
  eE,
  eL,
  eU,
  eK,
  e_,
  eY,
  eF,
  eH,
  eV,
  eJ,
  eZ,
  Q,
  ti,
  eg,
  to,
  tc,
}) {
  return (
    <div className="space-y-6">
      <LabeledToggleSwitch
        data-element-id="custom-model-capabilities-auto-check-checkbox"
        enabled={enabled2}
        setEnabled={(e) => setEnabled2(e)}
        locked={locked}
        label={Z({
          id: "h4bebP",
        })}
        description={Z({
          id: "QNEYi_",
        })}
      />
      <div className="space-y-6">
        <div>
          <h4 className={modelSectionHeadingClasses}>
            <Trans id="PpZkda" />
          </h4>
          <div className="mt-3 space-y-3">
            {tD({
              key: "systemMessageSupported",
              enabled: eR,
              setEnabled: ez,
              label: Z({
                id: "0PIl7J",
              }),
              description: Z({
                id: "gLOEtC",
              }),
              checkValue: tu.result?.features?.systemMessageSupported,
            })}
            {tD({
              key: "streamOutputSupported",
              enabled: eB,
              setEnabled: eW,
              label: Z({
                id: "BxntUw",
              }),
              description: Z({
                id: "jdrKSV",
              }),
              checkValue: tu.result?.features?.streamOutputSupported,
            })}
            {tD({
              key: "pluginSupported",
              enabled: eT,
              setEnabled: eD,
              label: Z({
                id: "tPXGEg",
              }),
              description: Z({
                id: "JU7IcQ",
              }),
              checkValue: tu.result?.features?.pluginSupported,
            })}
            {tD({
              key: "visionSupported",
              enabled: eP,
              setEnabled: eE,
              label: Z({
                id: "UfnV0Z",
              }),
              description: Z({
                id: "oOoBur",
              }),
              checkValue: tu.result?.features?.visionSupported,
            })}
            {tD({
              key: "pdfSupported",
              enabled: eL,
              setEnabled: eU,
              label: Z({
                id: "dFwe1M",
              }),
              description: Z({
                id: "n3Q6KL",
              }),
              checkValue: tu.result?.features?.pdfSupported,
            })}
            {tD({
              key: "externalImageURLSupported",
              enabled: eK,
              setEnabled: e_,
              label: Z({
                id: "-CTlT4",
              }),
              description: Z({
                id: "uNbXuf",
              }),
              checkValue: tu.result?.features?.externalImageURLSupported,
            })}
            {tD({
              key: "thinkingSupported",
              enabled: eY,
              setEnabled: eF,
              label: Z({
                id: "UNtDNS",
              }),
              description: Z({
                id: "RmQpTX",
              }),
              checkValue: tu.result?.features?.thinkingSupported,
            })}
            {tD({
              key: "promptCachingSupported",
              enabled: eH,
              setEnabled: eV,
              label: Z({
                id: "VRXmOS",
              }),
              description: Z({
                id: "7r867J",
              }),
              checkValue: tu.result?.features?.promptCachingSupported,
            })}
          </div>
        </div>
        <div className="pt-2">
          <div className="flex items-center justify-between">
            <h4 className={modelSectionHeadingClasses}>
              <Trans id="auvYlS" />
            </h4>
          </div>
          <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
            <Trans id="Gb8AS4" />
          </p>
          <div className="mt-3 space-y-3">
            {providerToolDefinitions.map((e) =>
              tD({
                key: e.id,
                enabled: eJ.includes(e.id),
                setEnabled: () => {
                  eZ((t) =>
                    t.includes(e.id)
                      ? t.filter((t) => t !== e.id)
                      : [...t, e.id],
                  );
                },
                label: e.name,
                description: e.shortDescription,
                checkValue: tu.result?.providerTools?.[e.id],
              }),
            )}
          </div>
        </div>
        <div className="pt-2">
          <div className="flex items-center gap-2">
            <h4 className={modelSectionHeadingClasses}>
              <Trans id="sl-bjT" />
            </h4>
          </div>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {Q.filter((e) => ti(eg).includes(e.id)).map((e) => (
              <div className="flex items-center gap-1" key={e.id}>
                {tD({
                  key: e.id,
                  enabled: to.includes(e.id),
                  setEnabled: () => {
                    tc((t) =>
                      t.includes(e.id)
                        ? t.filter((t) => t !== e.id)
                        : [...t, e.id],
                    );
                  },
                  label: e.title,
                  checkValue: tu.result?.supportedParameters?.[e.id],
                })}
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={e.description}
                  data-tooltip-place="top"
                >
                  <HelpCircleIcon className="text-gray-400" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
