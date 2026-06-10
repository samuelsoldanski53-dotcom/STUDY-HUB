import { useGetStudyProgress, useListStudySessions, getListStudySessionsQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowLeft, Target, TrendingUp, Award, BarChart } from "lucide-react";
import { ResponsiveContainer, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { format } from "date-fns";

export function Progress() {
  const { data: progress, isLoading } = useGetStudyProgress();
  const { data: sessions } = useListStudySessions();

  if (isLoading) {
    return (
      <div className="flex-1 p-10">
        <div className="animate-pulse space-y-8">
          <div className="h-10 bg-secondary/50 w-1/4 rounded" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => <div key={i} className="h-32 bg-secondary/50 rounded" />)}
          </div>
          <div className="h-64 bg-secondary/50 rounded" />
        </div>
      </div>
    );
  }

  const totalCompleted = progress?.reduce((sum, p) => sum + p.totalSessions, 0) || 0;

  const chartData = progress
    ?.map(p => ({
      subject: p.subjectId,
      name: p.subjectName,
      avg: p.averageScore ? Math.round(p.averageScore) : 0,
      best: p.bestScore || 0,
    }))
    .sort((a, b) => b.avg - a.avg) || [];

  const avgReadiness = chartData.filter(c => c.avg > 0).length > 0
    ? Math.round(chartData.filter(c => c.avg > 0).reduce((acc, c) => acc + c.avg, 0) / chartData.filter(c => c.avg > 0).length)
    : 0;

  const recentSessions = sessions?.slice(0, 20) || [];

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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border p-6 rounded flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center text-primary shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Sessions</div>
              <div className="text-3xl font-bold text-foreground">{totalCompleted}</div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center text-primary shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Average Readiness</div>
              <div className="text-3xl font-bold text-primary">{avgReadiness}%</div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center text-primary shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Strongest Module</div>
              <div className="text-xl font-bold text-foreground truncate">{chartData[0]?.name || "N/A"}</div>
              {chartData[0] && <div className="text-sm text-primary">{chartData[0].best}% Peak</div>}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-6">
          <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-primary" /> Module Readiness
          </h2>
          {chartData.some(c => c.avg > 0) ? (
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
          ) : (
            <div className="h-40 flex items-center justify-center text-muted-foreground text-sm">
              Complete some sessions to see your readiness chart.
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold uppercase tracking-wider">Module Breakdown</h2>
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
                          <div className="h-full bg-primary" style={{ width: `${p.averageScore || 0}%` }} />
                        </div>
                        <span className="font-mono">{p.averageScore ? Math.round(p.averageScore) : 0}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-primary">{p.bestScore || 0}%</td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/study/${p.subjectId}`} className="text-xs font-bold uppercase text-primary hover:underline">
                        Study
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {recentSessions.length > 0 && (
          <div className="bg-card border border-border rounded overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-bold uppercase tracking-wider">Session History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Module</th>
                    <th className="px-6 py-4">Mode</th>
                    <th className="px-6 py-4">Score</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentSessions.map((s) => (
                    <tr key={s.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4">
                        <span className="text-xs font-bold bg-secondary px-2 py-0.5 rounded">{s.subjectId}</span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground capitalize">{s.mode}</td>
                      <td className="px-6 py-4 font-bold text-primary font-mono">
                        {s.score !== null ? `${s.score}%` : "—"}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {format(new Date(s.createdAt), "MMM d, HH:mm")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
