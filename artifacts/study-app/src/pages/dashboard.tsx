import { useListSubjects, useListStudySessions, useGetStudyProgress } from "@workspace/api-client-react";
import { Link } from "wouter";
import { BookOpen, Clock, Target, Trophy, ChevronRight, Activity, Zap } from "lucide-react";
import { format } from "date-fns";

export function Dashboard() {
  const { data: subjects, isLoading: isLoadingSubjects } = useListSubjects();
  const { data: sessions, isLoading: isLoadingSessions } = useListStudySessions();
  const { data: progress, isLoading: isLoadingProgress } = useGetStudyProgress();

  const recentSessions = sessions?.slice(0, 5) || [];
  
  // Calculate aggregate stats
  const totalSessions = progress?.reduce((sum, p) => sum + p.totalSessions, 0) || 0;
  const bestScore = progress?.reduce((max, p) => Math.max(max, p.bestScore || 0), 0) || 0;
  
  return (
    <div className="flex-1 overflow-auto p-6 md:p-10">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Flight Deck</h1>
        <p className="text-muted-foreground">Welcome back, Cadet. Your training awaits.</p>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-card border border-border p-6 rounded relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform group-hover:scale-110 transition-transform">
            <BookOpen className="w-16 h-16" />
          </div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Active Subjects
          </div>
          <div className="text-4xl font-bold text-primary">{subjects?.length || 0}</div>
        </div>
        
        <div className="bg-card border border-border p-6 rounded relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform group-hover:scale-110 transition-transform">
            <Clock className="w-16 h-16" />
          </div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Total Sessions
          </div>
          <div className="text-4xl font-bold text-primary">{totalSessions}</div>
        </div>

        <div className="bg-card border border-border p-6 rounded relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform group-hover:scale-110 transition-transform">
            <Trophy className="w-16 h-16" />
          </div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" /> Highest Score
          </div>
          <div className="text-4xl font-bold text-primary">{bestScore}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Subjects Grid */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold uppercase tracking-wider">Select Module</h2>
          </div>
          
          {isLoadingSubjects ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-secondary/50 h-32 rounded animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjects?.map((subject) => {
                const subjectProgress = progress?.find(p => p.subjectId === subject.id);
                
                return (
                  <Link
                    key={subject.id}
                    href={`/study/${subject.id}`}
                    className="group flex flex-col bg-card border border-border rounded p-5 hover:border-primary transition-colors relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-xs font-bold text-primary mb-1">{subject.id}</div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{subject.name}</h3>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    
                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                      <span>{subject.questionCount} Questions</span>
                      {subjectProgress && (
                        <span className="text-primary">{subjectProgress.averageScore ? Math.round(subjectProgress.averageScore) : 0}% Avg</span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Sessions */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold uppercase tracking-wider">Recent Logs</h2>
            <Link href="/progress" className="text-sm text-primary hover:underline">View All</Link>
          </div>
          
          {isLoadingSessions ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-secondary/50 h-20 rounded animate-pulse" />
              ))}
            </div>
          ) : recentSessions.length > 0 ? (
            <div className="space-y-4">
              {recentSessions.map((session) => (
                <div key={session.id} className="bg-card border border-border p-4 rounded flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-secondary px-2 py-0.5 rounded text-foreground">{session.subjectId}</span>
                      <span className="text-xs text-muted-foreground uppercase">{session.mode}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {format(new Date(session.createdAt), "MMM d, HH:mm")}
                    </div>
                  </div>
                  {session.score !== null && (
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{session.score}%</div>
                      <div className="text-[10px] uppercase text-muted-foreground">Score</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border border-dashed p-8 rounded text-center text-muted-foreground">
              <Clock className="w-8 h-8 mx-auto mb-3 opacity-20" />
              <p>No study sessions yet.</p>
              <p className="text-sm mt-1">Select a module to begin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}