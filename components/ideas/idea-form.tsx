import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form-field";
import { defaultThemes, statusLabels } from "@/lib/constants";
import { ideaStatuses, type Idea } from "@/lib/types";

export function IdeaForm({
  action,
  idea,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  idea?: Idea;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" name="title" required>
          <Input defaultValue={idea?.title ?? ""} id="title" name="title" required />
        </Field>
        <Field label="Ticker / Asset" name="ticker">
          <Input defaultValue={idea?.ticker ?? ""} id="ticker" name="ticker" />
        </Field>
        <Field label="Company / Asset" name="companyName">
          <Input
            defaultValue={idea?.companyName ?? ""}
            id="companyName"
            name="companyName"
          />
        </Field>
        <Field label="Theme" name="theme">
          <Select defaultValue={idea?.theme ?? ""} id="theme" name="theme">
            <option value="">Unassigned</option>
            {defaultThemes.map((theme) => (
              <option key={theme} value={theme}>
                {theme}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Status" name="status">
          <Select defaultValue={idea?.status ?? "new"} id="status" name="status">
            {ideaStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Priority" name="priority" help="1 is highest, 5 is lowest.">
          <Input
            defaultValue={idea?.priority ?? 3}
            id="priority"
            max={5}
            min={1}
            name="priority"
            type="number"
          />
        </Field>
        <Field label="Exchange" name="exchange">
          <Input defaultValue={idea?.exchange ?? ""} id="exchange" name="exchange" />
        </Field>
        <Field label="Sector" name="sector">
          <Input defaultValue={idea?.sector ?? ""} id="sector" name="sector" />
        </Field>
        <Field label="Geography" name="geography">
          <Input
            defaultValue={idea?.geography ?? ""}
            id="geography"
            name="geography"
          />
        </Field>
        <Field label="Source URL" name="sourceUrl">
          <Input
            defaultValue={idea?.sourceUrl ?? ""}
            id="sourceUrl"
            name="sourceUrl"
            type="url"
          />
        </Field>
      </div>
      <Field label="Initial thesis" name="initialThesis">
        <Textarea
          defaultValue={idea?.initialThesis ?? ""}
          id="initialThesis"
          name="initialThesis"
        />
      </Field>
      <Field label="Raw input / pasted source" name="rawInput">
        <Textarea defaultValue={idea?.rawInput ?? ""} id="rawInput" name="rawInput" />
      </Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Next action" name="nextAction">
          <Textarea
            defaultValue={idea?.nextAction ?? ""}
            id="nextAction"
            name="nextAction"
          />
        </Field>
        <Field label="Invalidation trigger" name="invalidationTrigger">
          <Textarea
            defaultValue={idea?.invalidationTrigger ?? ""}
            id="invalidationTrigger"
            name="invalidationTrigger"
          />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <Field label="AI conviction" name="aiConvictionScore">
          <Input
            defaultValue={idea?.aiConvictionScore ?? ""}
            id="aiConvictionScore"
            max={100}
            min={0}
            name="aiConvictionScore"
            type="number"
          />
        </Field>
        <Field label="Human conviction" name="humanConvictionScore">
          <Input
            defaultValue={idea?.humanConvictionScore ?? ""}
            id="humanConvictionScore"
            max={100}
            min={0}
            name="humanConvictionScore"
            type="number"
          />
        </Field>
        <Field label="Asymmetry" name="asymmetryScore">
          <Input
            defaultValue={idea?.asymmetryScore ?? ""}
            id="asymmetryScore"
            max={100}
            min={0}
            name="asymmetryScore"
            type="number"
          />
        </Field>
        <Field label="Research confidence" name="researchConfidenceScore">
          <Input
            defaultValue={idea?.researchConfidenceScore ?? ""}
            id="researchConfidenceScore"
            max={100}
            min={0}
            name="researchConfidenceScore"
            type="number"
          />
        </Field>
      </div>
      <Field label="Rejection / archive reason" name="rejectionReason">
        <Textarea
          defaultValue={idea?.rejectionReason ?? ""}
          id="rejectionReason"
          name="rejectionReason"
        />
      </Field>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
