import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useListSubjects, useCreateStudySession, useUpdateStudySession } from "@workspace/api-client-react";
import { getQuestionsForSubject } from "@/data/questions";
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy, RotateCcw } from "lucide-react";
import { Link } from "wouter";

type Phase = "idle" | "running" | "result";

export function Quiz() {
  const { subjectId } = useParams();
  const [, setLocation] = useLocation();
  const { data: subjects } = useListSubjects();
  const createSession = useCreateStudySession();
  const updateSession = useUpdateStudySession();

  const subject = subjects?.find(s => s.id === subjectId);
  const questions = getQuestionsForSubject(subjectId ?? "");

  const [phase, setPhase] = useState<Phase>("idle");
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);

  const q = questions[current];

  async function start() {
    const sess = await createSession.mutateAsync({ data: { subjectId: subjectId!, mode: "Quiz" } });
    setSessionId(sess.id);
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setScore(0);
    setPhase("running");
  }

  async function finish(finalScore: number) {
    setPhase("result");
    if (sessionId) {
      const pct = Math.round((finalScore / questions.length) * 100);
      await updateSession.mutateAsync({ id: sessionId, data: { score: pct, totalQuestions: questions.length } });
    }
  }

  function handleSelect(key: string) {
    if (revealed) return;
    setSelected(key);
    setRevealed(true);
    if (key === q.answer) setScore(s => s + 1);
  }

  function handleNextAfterReveal() {
    const newScore = score;
    const nextIdx = current + 1;
    if (nextIdx >= questions.length) {
      finish(newScore);
    } else {
      setCurrent(nextIdx);
      setSelected(null);
      setRevealed(false);
    }
  }

  if (!subject) return null;

  if (questions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-background">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6">
          <Trophy className="w-12 h-12 text-muted-foreground/50" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Questions Coming Soon</h2>
        <p className="text-muted-foreground mb-8 max-w-md">Quiz content for {subject.name} is currently being prepared by our instructors.</p>
        <Link href={`/study/${subjectId}`} className="inline-flex items-center gap-2 bg-card border border-border px-6 py-3 rounded-xl font-medium hover:bg-secondary transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Module
        </Link>
      </div>
    );
  }

  if (phase === "idle") {
    return (
      <div className="flex-1 flex flex-col bg-background">
        <div className="border-b border-border bg-card p-6 md:p-8">
          <div className="max-w-3xl mx-auto">
            <Link href={`/study/${subjectId}`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Link>
            <h1 className="text-3xl font-bold text-foreground">{subject.name} Quiz</h1>
            <p className="text-muted-foreground mt-2">{questions.length} multiple choice questions</p>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-card border border-border rounded-2xl p-10 max-w-md w-full text-center shadow-sm">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-6">
              {subject.id}
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Ready to begin?</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">You will be presented with {questions.length} questions. Your score will be recorded.</p>
            <button
              onClick={start}
              className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg shadow-sm hover:bg-primary/90 hover:shadow transition-all"
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const pct = Math.round((score / questions.length) * 100);
    const pass = pct >= 75;
    return (
      <div className="flex-1 flex flex-col bg-background">
        <div className="border-b border-border bg-card p-6 md:p-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-foreground">Quiz Results</h1>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-card border border-border rounded-2xl p-10 max-w-md w-full text-center shadow-sm">
            <div className={`text-7xl font-bold mb-4 ${pass ? "text-green-500" : "text-destructive"}`}>
              {pct}%
            </div>
            <div className="text-lg font-medium text-foreground mb-2">
              {score} out of {questions.length} correct
            </div>
            <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold mb-10 ${
              pass ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
            }`}>
              {pass ? "Pass - Good job!" : "Needs Improvement"}
            </div>
            
            <div className="flex flex-col gap-3">
              <button
                onClick={start}
                className="w-full flex items-center justify-center gap-2 border-2 border-primary text-primary bg-transparent px-6 py-4 rounded-xl font-bold hover:bg-primary/5 transition-colors"
              >
                <RotateCcw className="w-5 h-5" /> Retake Quiz
              </button>
              <Link
                href={`/study/${subjectId}`}
                className="w-full flex items-center justify-center bg-primary text-primary-foreground px-6 py-4 rounded-xl font-bold shadow-sm hover:bg-primary/90 transition-colors"
              >
                Done
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = ((current) / questions.length) * 100;

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Top Bar with Progress */}
      <div className="bg-card border-b border-border">
        <div className="h-1.5 bg-secondary w-full">
          <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="p-4 md:px-8 max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={`/study/${subjectId}`} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span className="font-semibold text-foreground hidden md:inline-block">{subject.name}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-sm font-medium text-muted-foreground">
              Question {current + 1} of {questions.length}
            </div>
            <div className="hidden md:flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span className="text-sm font-bold text-foreground">{score} correct</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 md:p-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold leading-snug text-foreground text-center">
              {q.question}
            </h2>
          </div>

          <div className="space-y-4">
            {Object.entries(q.options).map(([key, text]) => {
              const isSelected = selected === key;
              const isCorrect = key === q.answer;
              
              let btnClass = "w-full text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center gap-5 outline-none focus-visible:ring-4 focus-visible:ring-primary/20 ";
              let iconContent = null;
              
              if (!revealed) {
                btnClass += isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/40 hover:bg-secondary/50 cursor-pointer shadow-sm";
              } else {
                if (isCorrect) {
                  btnClass += "border-green-500 bg-green-50 text-green-900";
                  iconContent = <CheckCircle2 className="w-6 h-6 shrink-0 ml-auto text-green-500" />;
                } else if (isSelected && !isCorrect) {
                  btnClass += "border-red-500 bg-red-50 text-red-900 opacity-90";
                  iconContent = <XCircle className="w-6 h-6 shrink-0 ml-auto text-red-500" />;
                } else {
                  btnClass += "border-border bg-card opacity-40 grayscale-[0.5]";
                }
              }

              return (
                <button 
                  key={key} 
                  className={btnClass} 
                  onClick={() => handleSelect(key)} 
                  disabled={revealed}
                >
                  <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-base font-bold transition-colors ${
                    revealed && isCorrect ? "bg-green-500 text-white" :
                    revealed && isSelected && !isCorrect ? "bg-red-500 text-white" :
                    isSelected ? "bg-primary text-white" :
                    "bg-secondary text-foreground"
                  }`}>
                    {key.toUpperCase()}
                  </div>
                  <span className="text-lg leading-relaxed flex-1">{text}</span>
                  {iconContent}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {revealed && (
        <div className="bg-card border-t border-border p-6 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.05)] animate-in slide-in-from-bottom-4">
          <div className="max-w-3xl mx-auto flex justify-end">
            <button
              onClick={handleNextAfterReveal}
              className="bg-primary text-primary-foreground px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3 hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm"
            >
              {current + 1 < questions.length ? (
                <>Next Question <ChevronRight className="w-6 h-6" /></>
              ) : (
                <>Finish Quiz <Trophy className="w-6 h-6" /></>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}