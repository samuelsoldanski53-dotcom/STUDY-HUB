import { useParams, useLocation } from "wouter";
import { useListSubjects } from "@workspace/api-client-react";
import { ArrowLeft, Edit3, Layers, BookOpen } from "lucide-react";
import { Link } from "wouter";
import { getQuestionsForSubject } from "@/data/questions";

const MODES = [
  {
    id: "Quiz",
    path: "quiz",
    icon: Edit3,
    name: "Interactive Quiz",
    description: "Answer MCQ questions one at a time. Instant feedback on every choice.",
  },
  {
    id: "Flashcard",
    path: "flashcard",
    icon: Layers,
    name: "Flashcard Drill",
    description: "Flip cards to reveal answers and self-mark your knowledge retention.",
  },
  {
    id: "Notes",
    path: "notes",
    icon: BookOpen,
    name: "Revision Notes",
    description: "Concise exam-focused summaries with key facts and definitions.",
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
    <div className="flex-1 overflow-auto flex flex-col bg-background">
      <div className="bg-card border-b border-border p-8 md:p-12">
        <div className="max-w-5xl mx-auto">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Link>

          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-2xl font-bold text-primary shrink-0">
              {subject.id}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{subject.name}</h1>
              <p className="text-lg text-muted-foreground">{subject.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-8 md:p-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Select Study Mode</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MODES.map((mode) => {
              const hasContent = questionCount > 0 || mode.id === "Notes";
              return (
                <button
                  key={mode.id}
                  onClick={() => launch(mode.path)}
                  disabled={!hasContent}
                  className={`text-left p-8 rounded-2xl border transition-all duration-300 flex flex-col h-full
                    ${hasContent
                      ? "bg-card border-border shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-primary hover:bg-primary/[0.02] cursor-pointer"
                      : "bg-secondary/50 border-transparent opacity-60 cursor-not-allowed"
                    }`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                    hasContent ? "bg-primary/10 text-primary" : "bg-card text-muted-foreground"
                  }`}>
                    <mode.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{mode.name}</h3>
                  <p className="text-muted-foreground flex-1 mb-6 leading-relaxed">{mode.description}</p>
                  
                  <div className="mt-auto">
                    {mode.id !== "Notes" && questionCount > 0 && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-sm font-medium text-foreground">
                        {questionCount} questions
                      </span>
                    )}
                    {!hasContent && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-sm font-medium text-muted-foreground">
                        Coming soon
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {questionCount === 0 && (
            <div className="mt-10 bg-secondary/50 rounded-2xl p-6 flex items-center gap-4 text-muted-foreground">
              <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 shadow-sm">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <p>Questions for <span className="font-semibold text-foreground">{subject.name}</span> are being prepared. Revision notes are available now.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}