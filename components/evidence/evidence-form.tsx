import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form-field";
import {
  evidenceDirectionLabels,
  sourceTypeLabels,
} from "@/lib/constants";
import {
  evidenceDirections,
  humanReviewStatuses,
  sourceTypes,
  type EvidenceItem,
  type Idea,
} from "@/lib/types";
import { toTitleCase } from "@/lib/utils";

export function EvidenceForm({
  action,
  ideas,
  item,
  fixedIdeaId,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  ideas: Idea[];
  item?: EvidenceItem;
  fixedIdeaId?: string;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Idea" name="ideaId" required>
          <Select
            defaultValue={fixedIdeaId ?? item?.ideaId ?? ""}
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
        <Field label="Direction" name="evidenceDirection">
          <Select
            defaultValue={item?.evidenceDirection ?? "neutral"}
            id="evidenceDirection"
            name="evidenceDirection"
          >
            {evidenceDirections.map((direction) => (
              <option key={direction} value={direction}>
                {evidenceDirectionLabels[direction]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Source title" name="sourceTitle">
          <Input
            defaultValue={item?.sourceTitle ?? ""}
            id="sourceTitle"
            name="sourceTitle"
          />
        </Field>
        <Field label="Source type" name="sourceType">
          <Select
            defaultValue={item?.sourceType ?? "other"}
            id="sourceType"
            name="sourceType"
          >
            {sourceTypes.map((type) => (
              <option key={type} value={type}>
                {sourceTypeLabels[type]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Source URL" name="sourceUrl">
          <Input
            defaultValue={item?.sourceUrl ?? ""}
            id="sourceUrl"
            name="sourceUrl"
            type="url"
          />
        </Field>
        <Field label="Published date" name="publishedDate">
          <Input
            defaultValue={item?.publishedDate ?? ""}
            id="publishedDate"
            name="publishedDate"
            type="date"
          />
        </Field>
        <Field label="Reliability score" name="reliabilityScore">
          <Input
            defaultValue={item?.reliabilityScore ?? ""}
            id="reliabilityScore"
            max={100}
            min={0}
            name="reliabilityScore"
            type="number"
          />
        </Field>
        <Field label="Strength score" name="strengthScore">
          <Input
            defaultValue={item?.strengthScore ?? ""}
            id="strengthScore"
            max={100}
            min={0}
            name="strengthScore"
            type="number"
          />
        </Field>
        <Field label="Human review" name="humanReviewStatus">
          <Select
            defaultValue={item?.humanReviewStatus ?? "unreviewed"}
            id="humanReviewStatus"
            name="humanReviewStatus"
          >
            {humanReviewStatuses.map((status) => (
              <option key={status} value={status}>
                {toTitleCase(status)}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="Evidence summary" name="summary" required>
        <Textarea defaultValue={item?.summary ?? ""} id="summary" name="summary" />
      </Field>
      <Field label="Excerpt" name="excerpt">
        <Textarea defaultValue={item?.excerpt ?? ""} id="excerpt" name="excerpt" />
      </Field>
      <Field label="Notes" name="notes">
        <Textarea defaultValue={item?.notes ?? ""} id="notes" name="notes" />
      </Field>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
