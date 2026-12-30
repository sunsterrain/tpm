import { Trans, useLingui } from "@lingui/react";
import { Field } from "../../../shared/ui/Field.tsx";
import { FieldAffix } from "../ui/FieldAffix.tsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

type CustomModelForm = ReturnType<typeof useCustomModelForm>;

interface CustomModelPricingSectionProps {
  form: CustomModelForm;
  locked: boolean;
}

export function CustomModelPricingSection({ form, locked }: CustomModelPricingSectionProps) {
  const { _: translate } = useLingui();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 gap-x-3">
      <CostField form={form} locked={locked} id="prompt" label={translate("Input price")} />
      <CostField form={form} locked={locked} id="completion" label={translate("Output price")} />
      <CostField
        form={form}
        locked={locked}
        id="cache_creation"
        label={translate("Cache write price")}
      />
      <CostField
        form={form}
        locked={locked}
        id="cache_read"
        label={translate("Cache read price")}
      />
    </div>
  );
}

interface CostFieldProps extends CustomModelPricingSectionProps {
  id: keyof CustomModelForm["modelPricingEntry"];
  label: string;
}

/** A price in dollars per million tokens. */
function CostField({ form, locked, id, label }: CostFieldProps) {
  return (
    <div>
      <ModelFieldLabel>{label}</ModelFieldLabel>
      <div className="relative">
        <FieldAffix className="ps-3 start-0">
          <span className="text-gray-500">$</span>
        </FieldAffix>
        <Field
          data-element-id="custom-model-pricing-input"
          data-element-key={id}
          type="text"
          placeholder="0.00"
          variant="inset"
          className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50 min-w-[80px] !ps-7 !pe-[112px]"
          autoComplete="off"
          value={form.modelPricingEntry[id]}
          onChange={(event) =>
            form.setModelPricingEntry((previousRecord) => ({
              ...previousRecord,
              [id]: event.target.value,
            }))
          }
          disabled={locked}
        />
        <FieldAffix className="pe-3 end-0">
          <span className="text-gray-500 text-xs">
            <Trans id="/ 1M tokens" />
          </span>
        </FieldAffix>
      </div>
    </div>
  );
}
