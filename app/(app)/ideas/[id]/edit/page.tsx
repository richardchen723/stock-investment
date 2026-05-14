import { notFound } from "next/navigation";

import { updateIdeaAction } from "@/app/(app)/actions";
import { IdeaForm } from "@/components/ideas/idea-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getIdea } from "@/lib/db/repository";

interface EditIdeaPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditIdeaPage({ params }: EditIdeaPageProps) {
  const { id } = await params;
  const idea = await getIdea(id);
  if (!idea) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Edit idea
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{idea.title}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Idea details</CardTitle>
        </CardHeader>
        <CardContent>
          <IdeaForm
            action={updateIdeaAction.bind(null, idea.id)}
            idea={idea}
            submitLabel="Update idea"
          />
        </CardContent>
      </Card>
    </div>
  );
}
