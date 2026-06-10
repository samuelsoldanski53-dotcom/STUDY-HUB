import { useState } from "react";
import { useParams } from "wouter";
import { useListSubjects, useCreateStudySession, useUpdateStudySession } from "@workspace/api-client-react";
import { getQuestionsForSubject } from "@/data/questions";
import { ArrowLeft, RotateCcw, Trophy, Check, X } from "lucide-react";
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

  const q = questions[current];

  async function start() {
    const sess = await createSession.mutateAsync({ data: { subjectId: subjectId!, mode: "Flashcard" } });
    setSessionId(sess.id);
    setCurrent(0);
    setFlipped(false);
    setCorrect(0);
    setIncorrect(0);
    setPhase("running");
  }

  async function markCard(knew: boolean) {
    if (knew) setCorrect(c => c + 1);
    else setIncorrect(c => c + 1);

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
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-background">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6">
          <LayersIcon className="w-12 h-12 text-muted-foreground/50" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Flashcards Coming Soon</h2>
        <p className="text-muted-foreground mb-8 max-w-md">Content for {subject.name} is currently being prepared.</p>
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
            <h1 className="text-3xl font-bold text-foreground">{subject.name} Flashcards</h1>
            <p className="text-muted-foreground mt-2">{questions.length} cards to review</p>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-card border border-border rounded-2xl p-10 max-w-md w-full text-center shadow-sm">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-6">
              {subject.id}
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Flashcard Drill</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">Review {questions.length} cards. Flip to reveal the answer and grade your own recall.</p>
            <button
              onClick={start}
              className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg shadow-sm hover:bg-primary/90 hover:shadow transition-all"
            >
              Start Drill
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <div className="flex-1 flex flex-col bg-background">
        <div className="border-b border-border bg-card p-6 md:p-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-foreground">Drill Complete</h1>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-card border border-border rounded-2xl p-10 max-w-md w-full text-center shadow-sm">
            <div className={`text-7xl font-bold mb-4 ${pct >= 75 ? "text-green-500" : "text-amber-500"}`}>
              {pct}%
            </div>
            <div className="text-lg font-medium text-foreground mb-8">
              <span className="text-green-600 font-bold">{correct} knew</span>
              <span className="mx-3 text-muted-foreground">•</span>
              <span className="text-red-600 font-bold">{incorrect} missed</span>
            </div>
            
            <div className="flex flex-col gap-3">
              <button
                onClick={start}
                className="w-full flex items-center justify-center gap-2 border-2 border-primary text-primary bg-transparent px-6 py-4 rounded-xl font-bold hover:bg-primary/5 transition-colors"
              >
                <RotateCcw className="w-5 h-5" /> Drill Again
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

  const progressPct = (current / questions.length) * 100;
  const correctAnswer = q.options[q.answer];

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
            <span className="font-semibold text-foreground hidden md:inline-block">{subject.name} Flashcards</span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-green-600 bg-green-50 px-2 py-1 rounded-md">{correct} knew</span>
            <span className="text-red-600 bg-red-50 px-2 py-1 rounded-md">{incorrect} missed</span>
            <span className="text-muted-foreground ml-2">{current + 1} / {questions.length}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 md:p-12 flex flex-col items-center justify-center perspective-1000">
        <div className="w-full max-w-2xl">
          
          <button
            onClick={() => setFlipped(true)}
            disabled={flipped}
            className={`w-full min-h-[400px] relative transition-transform duration-500 transform-style-3d cursor-pointer ${
              flipped ? "rotate-y-180" : "hover:scale-[1.01]"
            }`}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            {/* Front of card */}
            <div className={`absolute inset-0 w-full h-full bg-card border border-border rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-md backface-hidden ${flipped ? 'hidden' : 'block'}`}>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-8">
                Question
              </div>
              <p className="text-2xl md:text-3xl font-semibold leading-relaxed text-foreground">{q.question}</p>
              <div className="mt-12 text-sm font-medium text-muted-foreground animate-pulse">
                Tap to flip card
              </div>
            </div>

            {/* Back of card */}
            <div className={`absolute inset-0 w-full h-full bg-card border-2 border-primary/20 rounded-3xl p-10 flex flex-col shadow-md backface-hidden rotate-y-180 overflow-auto ${flipped ? 'block' : 'hidden'}`}>
              <div className="flex flex-col items-center justify-center flex-1 text-center">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-widest mb-6">
                  Answer
                </div>
                <p className="text-2xl md:text-3xl font-bold text-foreground leading-relaxed mb-8">
                  {correctAnswer}
                </p>
              </div>
              
              <div className="mt-auto pt-6 border-t border-border w-full text-left">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Context</p>
                <div className="space-y-2">
                  {Object.entries(q.options).map(([k, v]) => (
                    <div key={k} className={`text-sm p-3 rounded-xl flex gap-3 ${
                      k === q.answer 
                        ? "bg-green-50 text-green-900 border border-green-100" 
                        : "bg-secondary/50 text-muted-foreground border border-transparent"
                    }`}>
                      <span className="font-bold shrink-0">{k.toUpperCase()}.</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </button>

          {/* Action Buttons (visible only when flipped) */}
          <div className={`mt-8 flex gap-4 transition-all duration-300 ${flipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
            <button
              onClick={(e) => { e.stopPropagation(); markCard(false); }}
              className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-red-200 text-red-600 py-4 rounded-2xl font-bold text-lg hover:bg-red-50 hover:border-red-300 transition-colors shadow-sm"
            >
              <X className="w-6 h-6" /> Didn't Know
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); markCard(true); }}
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition-colors shadow-sm"
            >
              <Check className="w-6 h-6" /> Knew It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dummy icon for empty state
function LayersIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>
  );
}