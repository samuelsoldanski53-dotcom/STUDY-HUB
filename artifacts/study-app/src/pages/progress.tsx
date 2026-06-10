import { useGetStudyProgress, useListOpenaiConversations, useDeleteOpenaiConversation, getListOpenaiConversationsQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowLeft, Target, TrendingUp, Award, BarChart, MessageSquare, Trash2, Loader2 } from "lucide-react";
import { ResponsiveContainer, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";

export function Progress() {
  const { data: progress, isLoading } = useGetStudyProgress();
  const { data: conversations, isLoading: isLoadingConversations } = useListOpenaiConversations();
  const deleteConversation = useDeleteOpenaiConversation();
  const queryClient = useQueryClient();

  const handleDeleteConversation = async (id: number) => {
    if (confirm("Are you sure you want to delete this study log?")) {
      await deleteConversation.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-10">
        <div className="animate-pulse space-y-8">
          <div className="h-10 bg-secondary/50 w-1/4 rounded"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-32 bg-secondary/50 rounded"></div>
            <div className="h-32 bg-secondary/50 rounded"></div>
            <div className="h-32 bg-secondary/50 rounded"></div>
          </div>
          <div className="h-64 bg-secondary/50 rounded"></div>
        </div>
      </div>
    );
  }

  // Calculate aggregates
  const totalCompleted = progress?.reduce((sum, p) => sum + p.totalSessions, 0) || 0;
  
  // Prepare chart data
  const chartData = progress?.map(p => ({
    subject: p.subjectId,
    name: p.subjectName,
    avg: p.averageScore ? Math.round(p.averageScore) : 0,
    best: p.bestScore || 0,
  })).sort((a, b) => b.avg - a.avg) || [];

  return (
    <div className="flex-1 overflow-auto p-6 md:p-10">
      <header className="mb-10 max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Performance Metrics</h1>
        </div>
        <p className="text-muted-foreground">Track your readiness for the ATPL examinations.</p>
      </header>

      <div className="max-w-5xl mx-auto space-y-10">
        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border p-6 rounded flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center text-primary shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Logs</div>
              <div className="text-3xl font-bold text-foreground">{totalCompleted}</div>
            </div>
          </div>
          
          <div className="bg-card border border-border p-6 rounded flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center text-primary shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Average Readiness</div>
              <div className="text-3xl font-bold text-primary">
                {chartData.length > 0 
                  ? Math.round(chartData.reduce((acc, c) => acc + c.avg, 0) / chartData.filter(c => c.avg > 0).length || 1) 
                  : 0}%
              </div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center text-primary shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Strongest Area</div>
              <div className="text-xl font-bold text-foreground truncate">{chartData[0]?.name || "N/A"}</div>
              <div className="text-sm text-primary">{chartData[0]?.best || 0}% Peak</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-card border border-border rounded p-6">
          <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-primary" /> Module Readiness
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="subject" stroke="var(--color-muted-foreground)" tick={{ fill: 'var(--color-muted-foreground)' }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fill: 'var(--color-muted-foreground)' }} domain={[0, 100]} />
                <Tooltip 
                  cursor={{ fill: 'var(--color-secondary)' }}
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', color: 'var(--color-foreground)' }}
                  itemStyle={{ color: 'var(--color-primary)' }}
                />
                <Bar dataKey="avg" name="Average Score %" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed List */}
        <div className="bg-card border border-border rounded overflow-hidden mb-10">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold uppercase tracking-wider">Detailed Report</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Module</th>
                  <th className="px-6 py-4">Sessions</th>
                  <th className="px-6 py-4">Avg Score</th>
                  <th className="px-6 py-4">Best Score</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {progress?.map((p) => (
                  <tr key={p.subjectId} className="hover:bg-secondary/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-foreground">{p.subjectId}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-[200px]">{p.subjectName}</div>
                    </td>
                    <td className="px-6 py-4 font-mono">{p.totalSessions}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-secondary rounded overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${p.averageScore || 0}%` }}
                          />
                        </div>
                        <span className="font-mono">{p.averageScore ? Math.round(p.averageScore) : 0}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-primary">{p.bestScore || 0}%</td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/study/${p.subjectId}`}
                        className="text-xs font-bold uppercase text-primary hover:underline"
                      >
                        Study
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Conversations */}
        <div className="bg-card border border-border rounded overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" /> Study Chat Logs
            </h2>
          </div>
          <div className="overflow-x-auto">
            {isLoadingConversations ? (
              <div className="p-10 flex justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            ) : conversations && conversations.length > 0 ? (
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {conversations.map((conv) => (
                    <tr key={conv.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4 font-medium text-foreground">{conv.title}</td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {format(new Date(conv.createdAt), "MMM d, yyyy HH:mm")}
                      </td>
                      <td className="px-6 py-4 text-right flex items-center justify-end gap-4">
                        <Link 
                          href={`/chat/${conv.id}`}
                          className="text-xs font-bold uppercase text-primary hover:underline"
                        >
                          View
                        </Link>
                        <button 
                          onClick={() => handleDeleteConversation(conv.id)}
                          className="text-destructive hover:text-destructive/80 transition-colors"
                          title="Delete Log"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-20" />
                <p>No chat logs found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}