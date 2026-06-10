import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useListSubjects, useCreateStudySession, useCreateOpenaiConversation } from "@workspace/api-client-react";
import { ArrowLeft, BookOpen, Layers, Edit3, Calculator, PlaneTakeoff, Loader2 } from "lucide-react";
import { Link } from "wouter";

const MODES = [
  {
    id: "Quiz",
    name: "Interactive Quiz",
    icon: Edit3,
    description: "Multiple choice and short answer questions. Test your knowledge under pressure.",
    promptTemplate: "Start a quiz on [SUBJECT]. Ask me 10 MCQ questions one at a time. Wait for my answer before moving to the next."
  },
  {
    id: "Flashcard",
    name: "Flashcard Drill",
    icon: Layers,
    description: "Rapid-fire Q&A. Flip the card mentally before revealing the answer.",
    promptTemplate: "Generate 10 flashcards for [SUBJECT]. Use 'Test Me' mode — show the question, wait for my answer, then reveal and explain."
  },
  {
    id: "Notes",
    name: "Revision Notes",
    icon: BookOpen,
    description: "Concise, exam-focused summaries of key concepts, definitions, and facts.",
    promptTemplate: "Give me concise exam-focused revision notes for [SUBJECT]. Cover key definitions, formulas, and important facts. Use bullet points."
  },
  {
    id: "Solver",
    name: "Problem Solver",
    icon: Calculator,
    description: "Step-by-step walkthroughs for complex math, physics, or navigation problems.",
    promptTemplate: "I need help solving problems in [SUBJECT]. I'll paste a question and you walk me through it step-by-step. Let me know you're ready."
  }
];

export function StudySelector() {
  const { subjectId } = useParams();
  const [, setLocation] = useLocation();
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  
  const { data: subjects } = useListSubjects();
  const createSession = useCreateStudySession();
  const createConversation = useCreateOpenaiConversation();
  
  const subject = subjects?.find(s => s.id === subjectId);
  
  const handleStart = async () => {
    if (!selectedMode || !subject) return;
    
    setIsStarting(true);
    try {
      // 1. Create study session record
      const session = await createSession.mutateAsync({
        data: {
          subjectId: subject.id,
          mode: selectedMode
        }
      });
      
      // 2. Create OpenAI conversation
      const dateStr = new Date().toISOString().split('T')[0];
      const conversation = await createConversation.mutateAsync({
        data: {
          title: `${selectedMode} - ${subject.name} - ${dateStr}`
        }
      });
      
      // 3. Navigate to chat with initial prompt in state
      const modeConfig = MODES.find(m => m.id === selectedMode);
      const initialPrompt = modeConfig?.promptTemplate.replace('[SUBJECT]', subject.name);
      
      // Pass the initial prompt and session ID via URL state/search params (simple encode)
      setLocation(`/chat/${conversation.id}?prompt=${encodeURIComponent(initialPrompt || '')}&sessionId=${session.id}`);
    } catch (error) {
      console.error("Failed to start session:", error);
      setIsStarting(false);
    }
  };
  
  if (!subject) {
    return (
      <div className="flex-1 p-10 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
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
            <span className="w-2 h-6 bg-primary inline-block"></span>
            Configure Study Parameters
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                className={`text-left p-6 rounded border transition-all duration-200 relative overflow-hidden ${
                  selectedMode === mode.id 
                    ? "bg-secondary border-primary shadow-[0_0_0_1px_rgba(255,165,0,0.5)]" 
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                {selectedMode === mode.id && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full" />
                )}
                
                <div className={`w-10 h-10 rounded flex items-center justify-center mb-4 ${
                  selectedMode === mode.id ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                }`}>
                  <mode.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold mb-2">{mode.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{mode.description}</p>
              </button>
            ))}
          </div>
          
          <div className="flex justify-end pt-6 border-t border-border">
            <button
              onClick={handleStart}
              disabled={!selectedMode || isStarting}
              className="bg-primary text-primary-foreground px-8 py-3 rounded font-bold uppercase tracking-wide flex items-center gap-2 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isStarting ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Initiating...</>
              ) : (
                <><PlaneTakeoff className="w-5 h-5" /> Launch Session</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}