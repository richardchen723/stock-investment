import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form-field";
import type { Idea } from "@/lib/types";

export function DocumentForm({
  action,
  ideas,
}: {
  action: (formData: FormData) => Promise<void>;
  ideas: Idea[];
}) {
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Idea" name="ideaId">
          <Select id="ideaId" name="ideaId">
            <option value="">General research document</option>
            {ideas.map((idea) => (
              <option key={idea.id} value={idea.id}>
                {idea.ticker ? `${idea.ticker} · ` : ""}
                {idea.title}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="File name" name="fileName" required>
          <Input id="fileName" name="fileName" required />
        </Field>
        <Field label="File type" name="fileType">
          <Input id="fileType" name="fileType" placeholder="pdf, markdown, text" />
        </Field>
        <Field label="Storage path" name="storagePath">
          <Input id="storagePath" name="storagePath" placeholder="Supabase path later" />
        </Field>
      </div>
      <Field label="Summary" name="summary">
        <Textarea id="summary" name="summary" />
      </Field>
      <Field label="Extracted text" name="extractedText">
        <Textarea id="extractedText" name="extractedText" />
      </Field>
      <Button type="submit">Add document record</Button>
    </form>
  );
}
