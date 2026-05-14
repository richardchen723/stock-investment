import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form-field";
import {
  catalystStatusLabels,
  catalystTypeLabels,
} from "@/lib/constants";
import {
  catalystStatuses,
  catalystTypes,
  type Catalyst,
  type Idea,
} from "@/lib/types";

export function CatalystForm({
  action,
  ideas,
  catalyst,
  fixedIdeaId,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  ideas: Idea[];
  catalyst?: Catalyst;
  fixedIdeaId?: string;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Idea" name="ideaId" required>
          <Select
            defaultValue={fixedIdeaId ?? catalyst?.ideaId ?? ""}
            disabled={Boolean(fixedIdeaId)}
            id="ideaId"
            name="ideaId"
            required
          >
            <option value="">Select idea</option>
            {ideas.map((idea) => (
              <option key={idea.id} value={idea.id}>
                {idea.ticker ? `${idea.ticker} · ` : ""}
                {idea.title}
              </option>
            ))}
          </Select>
          {fixedIdeaId ? <input name="ideaId" type="hidden" value={fixedIdeaId} /> : null}
        </Field>
        <Field label="Title" name="title" required>
          <Input defaultValue={catalyst?.title ?? ""} id="title" name="title" />
        </Field>
        <Field label="Type" name="catalystType">
          <Select
            defaultValue={catalyst?.catalystType ?? "other"}
            id="catalystType"
            name="catalystType"
          >
            {catalystTypes.map((type) => (
              <option key={type} value={type}>
                {catalystTypeLabels[type]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Status" name="status">
          <Select
            defaultValue={catalyst?.status ?? "upcoming"}
            id="status"
            name="status"
          >
            {catalystStatuses.map((status) => (
              <option key={status} value={status}>
                {catalystStatusLabels[status]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Expected date" name="expectedDate">
          <Input
            defaultValue={catalyst?.expectedDate ?? ""}
            id="expectedDate"
            name="expectedDate"
            type="date"
          />
        </Field>
        <Field label="Expected timeframe" name="expectedTimeframe">
          <Input
            defaultValue={catalyst?.expectedTimeframe ?? ""}
            id="expectedTimeframe"
            name="expectedTimeframe"
          />
        </Field>
        <Field label="Source URL" name="sourceUrl">
          <Input
            defaultValue={catalyst?.sourceUrl ?? ""}
            id="sourceUrl"
            name="sourceUrl"
            type="url"
          />
        </Field>
      </div>
      <Field label="Description" name="description">
        <Textarea
          defaultValue={catalyst?.description ?? ""}
          id="description"
          name="description"
        />
      </Field>
      <Field label="Expected impact" name="expectedImpact">
        <Textarea
          defaultValue={catalyst?.expectedImpact ?? ""}
          id="expectedImpact"
          name="expectedImpact"
        />
      </Field>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
