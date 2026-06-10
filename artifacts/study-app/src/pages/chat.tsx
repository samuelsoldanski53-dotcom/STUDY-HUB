import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { 
  useGetOpenaiConversation, getGetOpenaiConversationQueryKey,
  useListOpenaiMessages, getListOpenaiMessagesQueryKey,
  useUpdateStudySession
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Send, ArrowLeft, Bot, User, Loader2, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function ChatSession() {
  const { conversationId } = useParams();
  const [location] = useLocation();
  const convId = parseInt(conversationId || "0", 10);
  
  // Parse URL search params
  const searchParams = new URLSearchParams(window.location.search);
  const initialPrompt = searchParams.get("prompt");
  const sessionIdStr = searchParams.get("sessionId");
  const sessionId = sessionIdStr ? parseInt(sessionIdStr, 10) : null;
  
  const queryClient = useQueryClient();
  const updateSession = useUpdateStudySession();
  
  const { data: conversation } = useGetOpenaiConversation(convId, { 
    query: { enabled: !!convId } 
  });
  
  const { data: initialMessages, isLoading: isLoadingMessages } = useListOpenaiMessages(convId, {
    query: { enabled: !!convId }
  });
  
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [score, setScore] = useState<string>("");
  const [showScoreModal, setShowScoreModal] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasSentInitialPrompt = useRef(false);
  
  // Sync DB messages to local state
  useEffect(() => {
    if (initialMessages && !isStreaming) {
      setMessages(initialMessages.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()));
    }
  }, [initialMessages, isStreaming]);
  
  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);
  
  // Send initial prompt if provided
  useEffect(() => {
    if (initialPrompt && convId && !hasSentInitialPrompt.current && initialMessages?.length === 0) {
      hasSentInitialPrompt.current = true;
      sendMessage(initialPrompt);
      // Clean up URL to avoid resending on refresh
      window.history.replaceState({}, '', location);
    }
  }, [initialPrompt, convId, initialMessages]);
  
  const sendMessage = async (content: string) => {
    if (!content.trim() || isStreaming) return;
    
    // Add user message optimistically
    const userMsg = { role: "user", content, createdAt: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsStreaming(true);
    setStreamingText("");
    
    try {
      const BASE = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";
      const response = await fetch(`${BASE}/api/openai/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      
      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullContent = "";
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const dataStr = line.slice(6);
            if (dataStr === "[DONE]") continue;
            
            try {
              const json = JSON.parse(dataStr);
              if (json.content) {
                fullContent += json.content;
                setStreamingText(fullContent);
              }
            } catch (e) {
              console.error("Error parsing SSE JSON", e);
            }
          }
        }
      }
      
      // Finalize
      setIsStreaming(false);
      queryClient.invalidateQueries({ queryKey: getListOpenaiMessagesQueryKey(convId) });
      
    } catch (error) {
      console.error("Chat error:", error);
      setIsStreaming(false);
    }
  };
  
  const handleScoreSubmit = async () => {
    if (!sessionId || !score) return;
    
    try {
      await updateSession.mutateAsync({
        id: sessionId,
        data: {
          score: parseInt(score, 10),
          totalQuestions: 10 // Assumption or could be parsed
        }
      });
      setShowScoreModal(false);
      // Invalidate dashboard queries
    } catch (error) {
      console.error("Failed to save score", error);
    }
  };

  const titleParts = conversation?.title.split(' - ') || ["Study Session"];
  const modeName = titleParts[0];
  const subjectName = titleParts[1] || "";
  
  return (
    <div className="flex-1 flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="h-16 flex-shrink-0 border-b border-border bg-card px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/study/${titleParts[1] ? 'NAV' /* Fallback, in real app we might want subjectId in conversation */ : ''}`} className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-px h-6 bg-border mx-2"></div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">{modeName}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-foreground font-medium">{subjectName}</span>
            </div>
            <div className="text-sm font-semibold truncate max-w-[300px]">{conversation?.title}</div>
          </div>
        </div>
        
        {sessionId && modeName.includes('Quiz') && (
          <button 
            onClick={() => setShowScoreModal(true)}
            className="text-xs font-bold uppercase px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors rounded"
          >
            Log Score
          </button>
        )}
      </header>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-secondary border border-border' : 'bg-primary text-primary-foreground'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-muted-foreground" /> : <Bot className="w-5 h-5" />}
              </div>
              
              <div className={`max-w-[85%] rounded p-5 ${
                msg.role === 'user' 
                  ? 'bg-secondary text-foreground' 
                  : 'bg-card border border-border text-foreground prose prose-invert max-w-none'
              }`}>
                {msg.role === 'user' ? (
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                ) : (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                )}
              </div>
            </div>
          ))}
          
          {isStreaming && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center bg-primary text-primary-foreground">
                <Bot className="w-5 h-5" />
              </div>
              <div className="max-w-[85%] rounded p-5 bg-card border border-border text-foreground prose prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{streamingText}</ReactMarkdown>
                <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-1 align-middle"></span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Input */}
      <div className="border-t border-border bg-card p-4">
        <div className="max-w-4xl mx-auto relative flex items-end gap-2">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(inputValue);
              }
            }}
            placeholder="Awaiting command..."
            className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded p-4 pr-16 min-h-[60px] max-h-[200px] resize-none text-foreground outline-none font-mono text-sm transition-all"
            rows={1}
          />
          <button
            onClick={() => sendMessage(inputValue)}
            disabled={!inputValue.trim() || isStreaming}
            className="absolute right-2 bottom-2 w-10 h-10 flex items-center justify-center bg-primary text-primary-foreground rounded hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isStreaming ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
        <div className="max-w-4xl mx-auto text-center mt-2">
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Shift+Enter for newline</span>
        </div>
      </div>

      {/* Score Modal */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" /> Log Session Score
            </h3>
            <p className="text-muted-foreground mb-6 text-sm">Enter your final percentage score for this module to track your training progression.</p>
            
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">Score (%)</label>
              <input 
                type="number" 
                min="0" max="100"
                value={score}
                onChange={e => setScore(e.target.value)}
                className="w-full bg-background border border-border rounded p-3 text-lg font-bold text-primary focus:border-primary outline-none"
                placeholder="85"
              />
            </div>
            
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowScoreModal(false)}
                className="px-4 py-2 text-sm font-bold uppercase hover:bg-secondary rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleScoreSubmit}
                disabled={!score || isNaN(Number(score))}
                className="px-6 py-2 bg-primary text-primary-foreground text-sm font-bold uppercase rounded hover:bg-primary/90 disabled:opacity-50 transition-colors"
              >
                Save Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}