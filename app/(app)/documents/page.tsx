import Link from "next/link";

import {
  createDocumentAction,
  deleteDocumentAction,
} from "@/app/(app)/actions";
import { DocumentForm } from "@/components/documents/document-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { listDocuments, listIdeas } from "@/lib/db/repository";
import { formatDate } from "@/lib/utils";

export default async function DocumentsPage() {
  const [documents, ideas] = await Promise.all([listDocuments(), listIdeas()]);
  const ideaById = new Map(ideas.map((idea) => [idea.id, idea]));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Documents
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Source upload registry</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Phase 1 tracks document metadata and extracted text. Supabase Storage
          and AI document search are reserved for the next build phase.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Add document record</CardTitle>
        </CardHeader>
        <CardContent>
          <DocumentForm action={createDocumentAction} ideas={ideas} />
        </CardContent>
      </Card>
      {documents.length ? (
        <div className="space-y-4">
          {documents.map((document) => {
            const idea = document.ideaId ? ideaById.get(document.ideaId) : null;
            return (
              <Card key={document.id}>
                <CardHeader>
                  <CardTitle>{document.fileName}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {document.fileType} · {formatDate(document.updatedAt)} ·{" "}
                    {idea ? (
                      <Link
                        className="underline-offset-4 hover:underline"
                        href={`/ideas/${idea.id}`}
                      >
                        {idea.title}
                      </Link>
                    ) : (
                      "General research"
                    )}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{document.summary ?? "No summary yet."}</p>
                  <p className="rounded-md border bg-background p-3 font-mono text-xs text-muted-foreground">
                    {document.storagePath}
                  </p>
                  <form action={deleteDocumentAction.bind(null, document.id)}>
                    <Button size="sm" type="submit" variant="destructive">
                      Delete record
                    </Button>
                  </form>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          description="Add PDFs, text files, markdown notes, or storage references for later AI processing."
          title="No document records yet"
        />
      )}
    </div>
  );
}
