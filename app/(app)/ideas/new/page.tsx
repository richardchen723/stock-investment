import { createIdeaAction } from "@/app/(app)/actions";
import { IdeaForm } from "@/components/ideas/idea-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewIdeaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          New idea
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Capture a research case</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Idea details</CardTitle>
        </CardHeader>
        <CardContent>
          <IdeaForm action={createIdeaAction} submitLabel="Save idea" />
        </CardContent>
      </Card>
    </div>
  );
}
