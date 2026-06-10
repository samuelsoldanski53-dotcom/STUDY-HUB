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
    <div className="flex-1 overflow-auto p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-3 text-foreground">Flight Deck</h1>
          <p className="text-lg text-muted-foreground">Welcome back, Cadet. Let's continue your training.</p>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Active Subjects</div>
              <div className="text-3xl font-bold text-foreground">{subjects?.length || 0}</div>
            </div>
          </div>
          
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Total Sessions</div>
              <div className="text-3xl font-bold text-foreground">{totalSessions}</div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Highest Score</div>
              <div className="text-3xl font-bold text-foreground">{bestScore}%</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Subjects Grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Select Module</h2>
            </div>
            
            {isLoadingSubjects ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="bg-secondary/50 h-32 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {subjects?.map((subject) => {
                  const subjectProgress = progress?.find(p => p.subjectId === subject.id);
                  
                  return (
                    <Link
                      key={subject.id}
                      href={`/study/${subject.id}`}
                      className="group flex flex-col bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-primary/30 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="text-sm font-bold text-primary mb-2">{subject.id}</div>
                          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{subject.name}</h3>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                      
                      <div className="mt-auto pt-4 flex items-center justify-between text-sm text-muted-foreground">
                        <span>{subject.questionCount} Questions</span>
                        {subjectProgress && (
                          <span className="font-medium text-foreground">{subjectProgress.averageScore ? Math.round(subjectProgress.averageScore) : 0}% Avg</span>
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
              <h2 className="text-xl font-bold text-foreground">Recent Logs</h2>
              <Link href="/progress" className="text-sm text-primary font-medium hover:underline">View All</Link>
            </div>
            
            {isLoadingSessions ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-secondary/50 h-20 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : recentSessions.length > 0 ? (
              <div className="space-y-4">
                {recentSessions.map((session) => (
                  <div key={session.id} className="bg-card border border-border p-5 rounded-2xl shadow-sm flex items-center justify-between hover:border-primary/20 transition-colors">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">{session.subjectId}</span>
                        <span className="text-sm font-medium text-foreground">{session.mode}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(session.createdAt), "MMM d, HH:mm")}
                      </div>
                    </div>
                    {session.score !== null && (
                      <div className="text-right">
                        <div className="text-xl font-bold text-foreground">{session.score}%</div>
                        <div className="text-[10px] uppercase font-semibold text-muted-foreground">Score</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-card border border-border border-dashed p-10 rounded-2xl text-center shadow-sm">
                <div className="w-16 h-16 rounded-full bg-secondary mx-auto flex items-center justify-center mb-4">
                  <Clock className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <p className="text-foreground font-medium mb-1">No study sessions yet</p>
                <p className="text-sm text-muted-foreground">Select a module to begin your training.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}