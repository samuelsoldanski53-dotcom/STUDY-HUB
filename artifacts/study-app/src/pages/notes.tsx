import { useParams } from "wouter";
import { useListSubjects } from "@workspace/api-client-react";
import { SUBJECT_NOTES } from "@/data/questions";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "wouter";

export function Notes() {
  const { subjectId } = useParams();
  const { data: subjects } = useListSubjects();

  const subject = subjects?.find(s => s.id === subjectId);
  const notes = SUBJECT_NOTES[subjectId ?? ""];

  if (!subject) return null;

  if (!notes) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
        <BookOpen className="w-16 h-16 mx-auto mb-6 opacity-20" />
        <h2 className="text-2xl font-bold mb-3">Notes Coming Soon</h2>
        <p className="text-muted-foreground mb-6">Revision notes for {subject.name} are being prepared.</p>
        <Link href={`/study/${subjectId}`} className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border bg-card p-6">
        <Link href={`/study/${subjectId}`} className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Link>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-secondary border border-border rounded flex items-center justify-center text-sm font-bold text-primary shrink-0">
            {subject.id}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{notes.title}</h1>
            <p className="text-muted-foreground mt-1">Exam-focused revision notes · Key facts and definitions</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 md:p-10">
        <div className="max-w-3xl mx-auto space-y-8">
          {notes.sections.map((section, si) => (
            <div key={si} className="bg-card border border-border rounded overflow-hidden">
              <div className="px-6 py-4 border-b border-border bg-secondary/30">
                <h2 className="font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                  <span className="w-2 h-4 bg-primary inline-block rounded-sm" />
                  {section.heading}
                </h2>
              </div>
              <ul className="divide-y divide-border">
                {section.points.map((point, pi) => (
                  <li key={pi} className="px-6 py-3 flex gap-3 items-start hover:bg-secondary/20 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-sm leading-relaxed text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-primary/5 border border-primary/20 rounded p-6 text-sm text-muted-foreground">
            <p className="font-bold text-primary mb-2 uppercase tracking-wider text-xs">Study Tip</p>
            <p>After reading these notes, test yourself with the Quiz mode to check retention. Aim for 75%+ before your CAT examination.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
