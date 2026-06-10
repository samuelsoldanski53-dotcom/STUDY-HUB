import { useState } from "react";
import { useParams } from "wouter";
import { useListSubjects, useCreateStudySession, useUpdateStudySession } from "@workspace/api-client-react";
import { getQuestionsForSubject } from "@/data/questions";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw, Trophy, Check, X } from "lucide-react";
import { Link } from "wouter";

type Phase = "idle" | "running" | "result";

export function Flashcard() {
  const { subjectId } = useParams();
  const { data: subjects } = useListSubjects();
  const createSession = useCreateStudySession();
  const updateSession = useUpdateStudySession();

  const subject = subjects?.find(s => s.id === subjectId);
  const questions = getQuestionsForSubject(subjectId ?? "");

  const [phase, setPhase] = useState<Phase>("idle");
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(new Set());

  const q = questions[current];

  async function start() {
    const sess = await createSession.mutateAsync({ data: { subjectId: subjectId!, mode: "Flashcard" } });
    setSessionId(sess.id);
    setCurrent(0);
    setFlipped(false);
    setCorrect(0);
    setIncorrect(0);
    setSeen(new Set());
    setPhase("running");
  }

  async function markCard(knew: boolean) {
    if (knew) setCorrect(c => c + 1);
    else setIncorrect(c => c + 1);

    const newSeen = new Set(seen).add(current);
    setSeen(newSeen);

    const nextIdx = current + 1;
    if (nextIdx >= questions.length) {
      const finalCorrect = correct + (knew ? 1 : 0);
      setPhase("result");
      if (sessionId) {
        const pct = Math.round((finalCorrect / questions.length) * 100);
        await updateSession.mutateAsync({ id: sessionId, data: { score: pct, totalQuestions: questions.length } });
      }
    } else {
      setCurrent(nextIdx);
      setFlipped(false);
    }
  }

  if (!subject) return null;

  if (questions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
        <Trophy className="w-16 h-16 mx-auto mb-6 opacity-20" />
        <h2 className="text-2xl font-bold mb-3">Flashcards Coming Soon</h2>
        <p className="text-muted-foreground mb-6">Content for {subject.name} is being prepared.</p>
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
          <h1 className="text-2xl font-bold">{subject.name} — Flashcards</h1>
          <p className="text-muted-foreground mt-1">{questions.length} cards · Tap to flip</p>
        </div>
        <div className="flex-1 flex items-center justify-center p-10">
          <div className="bg-card border border-border rounded p-10 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-secondary border border-border rounded flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-6">
              {subject.id}
            </div>
            <h2 className="text-xl font-bold mb-2">{subject.name}</h2>
            <p className="text-muted-foreground mb-8">{questions.length} flashcards · Flip to reveal · Self-mark</p>
            <button
              onClick={start}
              className="bg-primary text-primary-foreground px-8 py-3 rounded font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors w-full"
            >
              Start Drill
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const total = correct + incorrect;
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card p-6">
          <h1 className="text-2xl font-bold">{subject.name} — Drill Complete</h1>
        </div>
        <div className="flex-1 flex items-center justify-center p-10">
          <div className="bg-card border border-border rounded p-10 max-w-md w-full text-center">
            <div className={`text-7xl font-bold mb-2 ${pct >= 75 ? "text-primary" : "text-destructive"}`}>{pct}%</div>
            <p className="text-muted-foreground mb-1">{correct} knew · {incorrect} didn't</p>
            <p className={`text-sm font-bold uppercase tracking-wider mb-8 ${pct >= 75 ? "text-primary" : "text-destructive"}`}>
              {pct >= 75 ? "Good recall" : "Keep drilling"}
            </p>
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

  const progress = (current / questions.length) * 100;
  const correctAnswer = q.options[q.answer];

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border bg-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/study/${subjectId}`} className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <span className="font-bold text-sm uppercase tracking-wider">{subject.id} Flashcards</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-green-500 font-bold">{correct} knew</span>
          <span className="text-destructive font-bold">{incorrect} missed</span>
          <span className="text-muted-foreground">{current + 1} / {questions.length}</span>
        </div>
      </div>

      <div className="w-full h-1 bg-secondary">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex-1 overflow-auto p-6 md:p-10 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl">
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest text-center mb-6">
            Card {current + 1} of {questions.length}
          </div>

          <button
            onClick={() => setFlipped(f => !f)}
            className="w-full min-h-64 bg-card border border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-all duration-200 cursor-pointer group"
          >
            {!flipped ? (
              <>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Question — tap to flip</div>
                <p className="text-xl font-semibold leading-relaxed">{q.question}</p>
              </>
            ) : (
              <>
                <div className="text-xs font-bold text-green-500 uppercase tracking-widest mb-4">Answer</div>
                <p className="text-2xl font-bold text-primary leading-relaxed">
                  {q.answer.toUpperCase()}. {correctAnswer}
                </p>
                <div className="mt-6 pt-6 border-t border-border w-full text-left">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">All options</p>
                  {Object.entries(q.options).map(([k, v]) => (
                    <div key={k} className={`text-sm py-1 flex gap-2 ${k === q.answer ? "text-green-400 font-semibold" : "text-muted-foreground"}`}>
                      <span className="font-bold shrink-0">{k.toUpperCase()}.</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </button>

          {flipped && (
            <div className="mt-6 flex gap-4">
              <button
                onClick={() => markCard(false)}
                className="flex-1 flex items-center justify-center gap-2 border border-destructive text-destructive py-3 rounded font-bold uppercase tracking-wide hover:bg-destructive/10 transition-colors"
              >
                <X className="w-5 h-5" /> Didn't Know
              </button>
              <button
                onClick={() => markCard(true)}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors"
              >
                <Check className="w-5 h-5" /> Knew It
              </button>
            </div>
          )}

          {!flipped && (
            <p className="text-center text-sm text-muted-foreground mt-4">Tap the card to reveal the answer</p>
          )}
        </div>
      </div>
    </div>
  );
}
