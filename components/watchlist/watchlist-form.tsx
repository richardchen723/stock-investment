import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form-field";
import type { Idea, WatchlistItem } from "@/lib/types";

export function WatchlistForm({
  action,
  ideas,
  item,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  ideas: Idea[];
  item?: WatchlistItem;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Idea" name="ideaId" required>
          <Select defaultValue={item?.ideaId ?? ""} id="ideaId" name="ideaId" required>
            <option value="">Select idea</option>
            {ideas.map((idea) => (
              <option key={idea.id} value={idea.id}>
                {idea.ticker ? `${idea.ticker} · ` : ""}
                {idea.title}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Position status" name="positionStatus">
          <Input
            defaultValue={item?.positionStatus ?? "Watchlist"}
            id="positionStatus"
            name="positionStatus"
          />
        </Field>
        <Field label="Ticker" name="ticker">
          <Input defaultValue={item?.ticker ?? ""} id="ticker" name="ticker" />
        </Field>
        <Field label="Company" name="companyName">
          <Input
            defaultValue={item?.companyName ?? ""}
            id="companyName"
            name="companyName"
          />
        </Field>
        <Field label="Entry zone" name="targetEntryZone">
          <Input
            defaultValue={item?.targetEntryZone ?? ""}
            id="targetEntryZone"
            name="targetEntryZone"
          />
        </Field>
        <Field label="Review frequency" name="reviewFrequency">
          <Input
            defaultValue={item?.reviewFrequency ?? "Weekly"}
            id="reviewFrequency"
            name="reviewFrequency"
          />
        </Field>
        <Field label="Next review date" name="nextReviewDate">
          <Input
            defaultValue={item?.nextReviewDate ?? ""}
            id="nextReviewDate"
            name="nextReviewDate"
            type="date"
          />
        </Field>
        <Field label="Current price" name="currentPrice">
          <Input
            defaultValue={item?.currentPrice ?? ""}
            id="currentPrice"
            name="currentPrice"
            step="0.01"
            type="number"
          />
        </Field>
        <Field label="Base target" name="targetPriceBase">
          <Input
            defaultValue={item?.targetPriceBase ?? ""}
            id="targetPriceBase"
            name="targetPriceBase"
            step="0.01"
            type="number"
          />
        </Field>
        <Field label="Bull target" name="targetPriceBull">
          <Input
            defaultValue={item?.targetPriceBull ?? ""}
            id="targetPriceBull"
            name="targetPriceBull"
            step="0.01"
            type="number"
          />
        </Field>
        <Field label="Downside price" name="downsidePrice">
          <Input
            defaultValue={item?.downsidePrice ?? ""}
            id="downsidePrice"
            name="downsidePrice"
            step="0.01"
            type="number"
          />
        </Field>
      </div>
      <Field label="Notes" name="notes">
        <Textarea defaultValue={item?.notes ?? ""} id="notes" name="notes" />
      </Field>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
