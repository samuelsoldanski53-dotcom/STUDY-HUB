import { useParams, useLocation } from "wouter";
import { useListSubjects } from "@workspace/api-client-react";
import { ArrowLeft, Edit3, Layers, BookOpen, PlaneTakeoff } from "lucide-react";
import { Link } from "wouter";
import { getQuestionsForSubject } from "@/data/questions";

const MODES = [
  {
    id: "Quiz",
    path: "quiz",
    icon: Edit3,
    name: "Interactive Quiz",
    description: "Answer MCQ questions one at a time. Instant feedback — correct answer revealed after each pick.",
  },
  {
    id: "Flashcard",
    path: "flashcard",
    icon: Layers,
    name: "Flashcard Drill",
    description: "Flip cards to reveal the answer. Self-mark to track what you know and what needs more work.",
  },
  {
    id: "Notes",
    path: "notes",
    icon: BookOpen,
    name: "Revision Notes",
    description: "Concise exam-focused summaries. Key facts, definitions, and rules — no noise.",
  },
];

export function StudySelector() {
  const { subjectId } = useParams();
  const [, setLocation] = useLocation();
  const { data: subjects } = useListSubjects();

  const subject = subjects?.find(s => s.id === subjectId);
  const questionCount = getQuestionsForSubject(subjectId ?? "").length;

  if (!subject) return null;

  function launch(modePath: string) {
    setLocation(`/${modePath}/${subjectId}`);
  }

  return (
    <div className="flex-1 overflow-auto flex flex-col">
      <div className="border-b border-border bg-card p-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Link>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-secondary border border-border rounded flex items-center justify-center text-xl font-bold text-primary">
              {subject.id}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{subject.name}</h1>
              <p className="text-muted-foreground mt-1">{subject.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 bg-background">
        <div className="max-w-4xl mx-auto py-8">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-8 flex items-center gap-3">
            <span className="w-2 h-6 bg-primary inline-block" />
            Select Study Mode
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {MODES.map((mode) => {
              const hasContent = questionCount > 0 || mode.id === "Notes";
              return (
                <button
                  key={mode.id}
                  onClick={() => launch(mode.path)}
                  disabled={!hasContent}
                  className={`text-left p-6 rounded border transition-all duration-200 relative overflow-hidden group
                    ${hasContent
                      ? "bg-card border-border hover:border-primary cursor-pointer"
                      : "bg-card border-border opacity-40 cursor-not-allowed"
                    }`}
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                  <div className="w-10 h-10 rounded bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <mode.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{mode.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mode.description}</p>
                  {mode.id !== "Notes" && questionCount > 0 && (
                    <div className="mt-4 text-xs font-bold text-primary uppercase tracking-widest">
                      {questionCount} questions
                    </div>
                  )}
                  {!hasContent && (
                    <div className="mt-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      Coming soon
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {questionCount === 0 && (
            <div className="bg-secondary/30 border border-border rounded p-5 text-sm text-muted-foreground">
              <span className="font-bold text-foreground">{subject.name}:</span> Questions are being prepared for this module. Revision notes are available now.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
