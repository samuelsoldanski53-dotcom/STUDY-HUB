import { useGetStudyProgress, useListStudySessions } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowLeft, Target, TrendingUp, Award, BarChart, Clock } from "lucide-react";
import { ResponsiveContainer, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { format } from "date-fns";

export function Progress() {
  const { data: progress, isLoading } = useGetStudyProgress();
  const { data: sessions } = useListStudySessions();

  if (isLoading) {
    return (
      <div className="flex-1 p-10 bg-background">
        <div className="max-w-6xl mx-auto animate-pulse space-y-10">
          <div className="h-12 bg-secondary/50 w-1/3 rounded-xl" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => <div key={i} className="h-32 bg-secondary/50 rounded-2xl" />)}
          </div>
          <div className="h-80 bg-secondary/50 rounded-2xl" />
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
    <div className="flex-1 overflow-auto p-6 md:p-12 bg-background">
      <div className="max-w-6xl mx-auto space-y-12">
        <header>
          <div className="flex items-center gap-4 mb-3">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Performance Metrics</h1>
          </div>
          <p className="text-lg text-muted-foreground ml-9">Track your readiness for the examinations.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border p-8 rounded-3xl shadow-sm flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Total Sessions</div>
              <div className="text-4xl font-bold text-foreground">{totalCompleted}</div>
            </div>
          </div>

          <div className="bg-card border border-border p-8 rounded-3xl shadow-sm flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Average Readiness</div>
              <div className="text-4xl font-bold text-primary">{avgReadiness}%</div>
            </div>
          </div>

          <div className="bg-card border border-border p-8 rounded-3xl shadow-sm flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Award className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-muted-foreground mb-1">Strongest Module</div>
              <div className="text-xl font-bold text-foreground truncate">{chartData[0]?.name || "N/A"}</div>
              {chartData[0] && <div className="text-sm font-medium text-primary mt-1">{chartData[0].best}% Peak Score</div>}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-8 flex items-center gap-3">
            <BarChart className="w-6 h-6 text-primary" /> Module Readiness
          </h2>
          {chartData.some(c => c.avg > 0) ? (
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis 
                    dataKey="subject" 
                    stroke="var(--color-muted-foreground)" 
                    tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12, fontWeight: 500 }} 
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)" 
                    tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} 
                    domain={[0, 100]} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'var(--color-secondary)', opacity: 0.5 }}
                    contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    itemStyle={{ color: 'var(--color-primary)', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="avg" name="Average %" radius={[6, 6, 0, 0]} maxBarSize={50}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.avg >= 75 ? 'var(--color-primary)' : 'var(--color-primary)'} fillOpacity={entry.avg >= 75 ? 1 : 0.6} />
                    ))}
                  </Bar>
                </RechartsBarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-48 bg-secondary/30 rounded-2xl flex flex-col items-center justify-center text-muted-foreground">
              <BarChart className="w-8 h-8 mb-3 opacity-50" />
              <p className="font-medium">Complete some sessions to see your chart.</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-8 border-b border-border bg-secondary/20">
              <h2 className="text-xl font-bold text-foreground">Module Breakdown</h2>
            </div>
            <div className="overflow-x-auto flex-1 p-2">
              <table className="w-full text-left">
                <thead className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Module</th>
                    <th className="px-6 py-4">Sessions</th>
                    <th className="px-6 py-4">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {progress?.map((p) => (
                    <tr key={p.subjectId} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <Link href={`/study/${p.subjectId}`} className="block group">
                          <div className="font-bold text-foreground group-hover:text-primary transition-colors">{p.subjectId}</div>
                          <div className="text-sm text-muted-foreground truncate max-w-[150px]">{p.subjectName}</div>
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-medium text-foreground">{p.totalSessions}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="font-bold text-primary w-10">{p.averageScore ? Math.round(p.averageScore) : 0}%</div>
                          <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden hidden sm:block">
                            <div className="h-full bg-primary" style={{ width: `${p.averageScore || 0}%` }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-8 border-b border-border bg-secondary/20">
              <h2 className="text-xl font-bold text-foreground">Session History</h2>
            </div>
            <div className="overflow-x-auto flex-1 p-2">
              {recentSessions.length > 0 ? (
                <table className="w-full text-left">
                  <thead className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Session</th>
                      <th className="px-6 py-4">Score</th>
                      <th className="px-6 py-4 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {recentSessions.map((s) => (
                      <tr key={s.id} className="hover:bg-secondary/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">{s.subjectId}</span>
                            <span className="text-sm font-medium text-foreground">{s.mode}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-bold ${s.score !== null && s.score >= 75 ? "text-green-600" : s.score !== null ? "text-amber-600" : "text-muted-foreground"}`}>
                            {s.score !== null ? `${s.score}%` : "—"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right text-sm text-muted-foreground">
                          {format(new Date(s.createdAt), "MMM d")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-12 text-center text-muted-foreground flex flex-col items-center">
                  <Clock className="w-8 h-8 mb-3 opacity-50" />
                  <p>No recent activity</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}