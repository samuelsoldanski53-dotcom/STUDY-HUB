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
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-background">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6">
          <BookOpen className="w-12 h-12 text-muted-foreground/50" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Notes Coming Soon</h2>
        <p className="text-muted-foreground mb-8 max-w-md">Revision notes for {subject.name} are currently being prepared.</p>
        <Link href={`/study/${subjectId}`} className="inline-flex items-center gap-2 bg-card border border-border px-6 py-3 rounded-xl font-medium hover:bg-secondary transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Module
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      <div className="border-b border-border bg-card p-8 md:p-12">
        <div className="max-w-4xl mx-auto">
          <Link href={`/study/${subjectId}`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Module
          </Link>
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-xl font-bold text-primary shrink-0">
              {subject.id}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{notes.title}</h1>
              <p className="text-lg text-muted-foreground">Exam-focused revision notes · Key facts and definitions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 md:p-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {notes.sections.map((section, si) => (
            <div key={si} className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
              <div className="px-8 py-6 border-b border-border bg-secondary/30">
                <h2 className="text-xl font-bold text-primary flex items-center gap-3">
                  <span className="w-2 h-6 bg-primary rounded-full inline-block" />
                  {section.heading}
                </h2>
              </div>
              <div className="p-8">
                <ul className="space-y-4">
                  {section.points.map((point, pi) => (
                    <li key={pi} className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-base leading-relaxed text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 flex gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-lg mb-2">Study Tip</h3>
              <p className="text-muted-foreground leading-relaxed">
                After reading these notes, test yourself with the Quiz mode to check retention. Aim for 75%+ before your examination.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}