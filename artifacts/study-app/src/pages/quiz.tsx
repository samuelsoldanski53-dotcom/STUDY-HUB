import { useState, useEffect } from "react";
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

  function handleNext() {
    const nextIdx = current + 1;
    if (nextIdx >= questions.length) {
      finish(score + (selected === q.answer ? 0 : 0));
    } else {
      setCurrent(nextIdx);
      setSelected(null);
      setRevealed(false);
    }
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
        <div className="text-6xl mb-6 opacity-20">
          <Trophy className="w-16 h-16 mx-auto" />
        </div>
        <h2 className="text-2xl font-bold mb-3">Questions Coming Soon</h2>
        <p className="text-muted-foreground mb-6">Quiz content for {subject.name} is being prepared.</p>
        <Link href={`/study/${subjectId}`} className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>
    );
  }

  if (phase === "idle") {
    return (
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card p-6">
          <Link href={`/study/${subjectId}`} className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Link>
          <h1 className="text-2xl font-bold">{subject.name} — Quiz</h1>
          <p className="text-muted-foreground mt-1">{questions.length} multiple choice questions</p>
        </div>
        <div className="flex-1 flex items-center justify-center p-10">
          <div className="bg-card border border-border rounded p-10 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-secondary border border-border rounded flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-6">
              {subject.id}
            </div>
            <h2 className="text-xl font-bold mb-2">{subject.name}</h2>
            <p className="text-muted-foreground mb-8">{questions.length} questions · Multiple choice · Score tracked</p>
            <button
              onClick={start}
              className="bg-primary text-primary-foreground px-8 py-3 rounded font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors w-full"
            >
              Begin Quiz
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
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card p-6">
          <h1 className="text-2xl font-bold">{subject.name} — Results</h1>
        </div>
        <div className="flex-1 flex items-center justify-center p-10">
          <div className="bg-card border border-border rounded p-10 max-w-md w-full text-center">
            <div className={`text-7xl font-bold mb-2 ${pass ? "text-primary" : "text-destructive"}`}>{pct}%</div>
            <div className="text-muted-foreground mb-1">{score} / {questions.length} correct</div>
            <div className={`text-sm font-bold uppercase tracking-wider mb-8 ${pass ? "text-primary" : "text-destructive"}`}>
              {pass ? "Pass" : "Needs Improvement"}
            </div>
            <div className="flex gap-4">
              <button
                onClick={start}
                className="flex-1 flex items-center justify-center gap-2 border border-primary text-primary px-6 py-3 rounded font-bold uppercase tracking-wide hover:bg-primary/10 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Retry
              </button>
              <Link
                href={`/study/${subjectId}`}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors"
              >
                Done
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((current) / questions.length) * 100;

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border bg-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/study/${subjectId}`} className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <span className="font-bold text-sm uppercase tracking-wider">{subject.id} Quiz</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">{current + 1} / {questions.length}</span>
          <span className="text-sm font-bold text-primary">{score} correct</span>
        </div>
      </div>

      <div className="w-full h-1 bg-secondary">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex-1 overflow-auto p-6 md:p-10">
        <div className="max-w-2xl mx-auto">
          <div className="mb-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
            Question {current + 1}
          </div>
          <h2 className="text-xl font-semibold leading-relaxed mb-8">{q.question}</h2>

          <div className="space-y-3 mb-8">
            {Object.entries(q.options).map(([key, text]) => {
              let cls = "w-full text-left p-4 rounded border transition-all duration-150 flex items-start gap-3 ";
              if (!revealed) {
                cls += selected === key
                  ? "border-primary bg-secondary"
                  : "border-border bg-card hover:border-primary/50 cursor-pointer";
              } else if (key === q.answer) {
                cls += "border-green-500 bg-green-500/10 text-green-400";
              } else if (key === selected && key !== q.answer) {
                cls += "border-destructive bg-destructive/10 text-destructive";
              } else {
                cls += "border-border bg-card opacity-50";
              }

              return (
                <button key={key} className={cls} onClick={() => handleSelect(key)} disabled={revealed}>
                  <span className={`shrink-0 w-7 h-7 rounded flex items-center justify-center text-xs font-bold border ${
                    revealed && key === q.answer ? "bg-green-500 border-green-500 text-white" :
                    revealed && key === selected && key !== q.answer ? "bg-destructive border-destructive text-white" :
                    "border-current"
                  }`}>
                    {key.toUpperCase()}
                  </span>
                  <span className="leading-relaxed">{text}</span>
                  {revealed && key === q.answer && <CheckCircle2 className="w-5 h-5 shrink-0 ml-auto text-green-500" />}
                  {revealed && key === selected && key !== q.answer && <XCircle className="w-5 h-5 shrink-0 ml-auto text-destructive" />}
                </button>
              );
            })}
          </div>

          {revealed && (
            <div className="flex justify-end">
              <button
                onClick={handleNextAfterReveal}
                className="bg-primary text-primary-foreground px-8 py-3 rounded font-bold uppercase tracking-wide flex items-center gap-2 hover:bg-primary/90 transition-colors"
              >
                {current + 1 < questions.length ? (
                  <><ChevronRight className="w-5 h-5" /> Next Question</>
                ) : (
                  <><Trophy className="w-5 h-5" /> See Results</>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
