import { Router, type IRouter } from "express";
import { eq, sql, max, avg } from "drizzle-orm";
import { db, studySessionsTable } from "@workspace/db";

const router: IRouter = Router();

// Static subject definitions based on the extracted study materials
const SUBJECTS = [
  {
    id: "AGK",
    name: "Aircraft General Knowledge",
    description: "Engines, systems, instruments, airworthiness, and aircraft operation",
    questionCount: 20,
  },
  {
    id: "ALW",
    name: "Air Law",
    description: "ICAO conventions, Chicago Convention, airspace classification, regulations",
    questionCount: 30,
  },
  {
    id: "NAV",
    name: "Navigation",
    description: "General navigation, instruments, charts, flight planning, and radio navigation",
    questionCount: 25,
  },
  {
    id: "MET",
    name: "Meteorology",
    description: "Weather, atmosphere, forecasts, METAR, TAF, and meteorological services",
    questionCount: 20,
  },
  {
    id: "HP",
    name: "Human Performance",
    description: "Physiology, psychology, CRM, fatigue, and human factors in aviation",
    questionCount: 20,
  },
  {
    id: "OPC",
    name: "Operational Procedures",
    description: "Standard operating procedures, emergency procedures, and ICAO standards",
    questionCount: 15,
  },
  {
    id: "POF",
    name: "Principles of Flight",
    description: "Aerodynamics, stability, control, and performance theory",
    questionCount: 20,
  },
  {
    id: "FPP",
    name: "Flight Planning & Performance",
    description: "Weight & balance, performance charts, fuel planning, and flight log",
    questionCount: 15,
  },
];

router.get("/subjects", async (_req, res): Promise<void> => {
  res.json(SUBJECTS);
});

router.get("/sessions", async (_req, res): Promise<void> => {
  const sessions = await db
    .select()
    .from(studySessionsTable)
    .orderBy(studySessionsTable.createdAt);
  res.json(sessions);
});

router.post("/sessions", async (req, res): Promise<void> => {
  const { subjectId, mode } = req.body;
  if (!subjectId || !mode) {
    res.status(400).json({ error: "subjectId and mode are required" });
    return;
  }
  const [session] = await db
    .insert(studySessionsTable)
    .values({ subjectId, mode })
    .returning();
  res.status(201).json(session);
});

router.patch("/sessions/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const { score, totalQuestions } = req.body;

  const [session] = await db
    .update(studySessionsTable)
    .set({
      score: score ?? null,
      totalQuestions: totalQuestions ?? null,
      completedAt: new Date(),
    })
    .where(eq(studySessionsTable.id, id))
    .returning();

  if (!session) {
    res.status(404).json({ error: "Session not found" });
    return;
  }
  res.json(session);
});

router.get("/progress", async (_req, res): Promise<void> => {
  const rows = await db
    .select({
      subjectId: studySessionsTable.subjectId,
      totalSessions: sql<number>`count(*)::int`,
      averageScore: avg(
        sql<number>`CASE WHEN ${studySessionsTable.totalQuestions} > 0 THEN (${studySessionsTable.score}::float / ${studySessionsTable.totalQuestions}::float) * 100 ELSE NULL END`
      ),
      bestScore: max(studySessionsTable.score),
    })
    .from(studySessionsTable)
    .where(sql`${studySessionsTable.completedAt} IS NOT NULL`)
    .groupBy(studySessionsTable.subjectId);

  const progress = rows.map((row) => {
    const subject = SUBJECTS.find((s) => s.id === row.subjectId);
    return {
      subjectId: row.subjectId,
      subjectName: subject?.name ?? row.subjectId,
      totalSessions: row.totalSessions,
      averageScore: row.averageScore ? parseFloat(String(row.averageScore)) : null,
      bestScore: row.bestScore,
    };
  });

  res.json(progress);
});

export default router;
