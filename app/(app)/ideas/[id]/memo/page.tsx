import { notFound } from "next/navigation";

import { updateMemoAction } from "@/app/(app)/actions";
import { IdeaDetailNav } from "@/components/ideas/idea-detail-nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/form-field";
import { getIdeaBundle } from "@/lib/db/repository";

interface MemoPageProps {
  params: Promise<{ id: string }>;
}

export default async function MemoPage({ params }: MemoPageProps) {
  const { id } = await params;
  const bundle = await getIdeaBundle(id);
  if (!bundle) {
    notFound();
  }

  const { idea, memo } = bundle;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Thesis memo
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{idea.title}</h1>
      </div>
      <IdeaDetailNav current="memo" id={idea.id} />
      <Card>
        <CardHeader>
          <CardTitle>Editable memo</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateMemoAction.bind(null, idea.id)} className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Memo title" name="title">
                <Input defaultValue={memo?.title ?? idea.title} id="title" name="title" />
              </Field>
              <Field label="One-sentence thesis" name="oneSentenceThesis">
                <Input
                  defaultValue={memo?.oneSentenceThesis ?? idea.initialThesis ?? ""}
                  id="oneSentenceThesis"
                  name="oneSentenceThesis"
                />
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Variant perception" name="variantPerception">
                <Textarea
                  defaultValue={memo?.variantPerception ?? ""}
                  id="variantPerception"
                  name="variantPerception"
                />
              </Field>
              <Field label="Why now" name="whyNow">
                <Textarea defaultValue={memo?.whyNow ?? ""} id="whyNow" name="whyNow" />
              </Field>
              <Field label="Business summary" name="businessSummary">
                <Textarea
                  defaultValue={memo?.businessSummary ?? ""}
                  id="businessSummary"
                  name="businessSummary"
                />
              </Field>
              <Field label="Supply-chain context" name="supplyChainContext">
                <Textarea
                  defaultValue={memo?.supplyChainContext ?? ""}
                  id="supplyChainContext"
                  name="supplyChainContext"
                />
              </Field>
              <Field label="Bull case" name="bullCase">
                <Textarea
                  defaultValue={memo?.bullCase ?? ""}
                  id="bullCase"
                  name="bullCase"
                />
              </Field>
              <Field label="Bear case" name="bearCase">
                <Textarea
                  defaultValue={memo?.bearCase ?? ""}
                  id="bearCase"
                  name="bearCase"
                />
              </Field>
              <Field label="Risk / reward summary" name="riskRewardSummary">
                <Textarea
                  defaultValue={memo?.riskRewardSummary ?? ""}
                  id="riskRewardSummary"
                  name="riskRewardSummary"
                />
              </Field>
              <Field label="Valuation notes" name="valuationNotes">
                <Textarea
                  defaultValue={memo?.valuationNotes ?? ""}
                  id="valuationNotes"
                  name="valuationNotes"
                />
              </Field>
              <Field label="Catalyst summary" name="catalystSummary">
                <Textarea
                  defaultValue={memo?.catalystSummary ?? ""}
                  id="catalystSummary"
                  name="catalystSummary"
                />
              </Field>
              <Field label="Invalidation trigger" name="invalidationTrigger">
                <Textarea
                  defaultValue={
                    memo?.invalidationTrigger ?? idea.invalidationTrigger ?? ""
                  }
                  id="invalidationTrigger"
                  name="invalidationTrigger"
                />
              </Field>
            </div>
            <Field label="Human-edited Markdown" name="humanEditedMarkdown">
              <Textarea
                className="min-h-64 font-mono"
                defaultValue={memo?.humanEditedMarkdown ?? ""}
                id="humanEditedMarkdown"
                name="humanEditedMarkdown"
              />
            </Field>
            <Button type="submit">Save memo</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
