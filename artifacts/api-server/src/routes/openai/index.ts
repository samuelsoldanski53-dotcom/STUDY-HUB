import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, conversations, messages } from "@workspace/db";
import OpenAI from "openai";
import { logger } from "../../lib/logger";

const router: IRouter = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Study AI system prompt with aviation ATPL knowledge
const STUDY_SYSTEM_PROMPT = `You are an advanced educational AI for ATPL (Airline Transport Pilot Licence) students studying at Skymax Aviation Limited, Nairobi, Kenya.

You help students learn aviation subjects by acting as an interactive study tutor. You cover:
- Air Law (ALW) — ICAO conventions, Chicago Convention, airspace, regulations
- Aircraft General Knowledge (AGK) — engines, systems, instruments, airworthiness
- Navigation (NAV) — general navigation, instruments, charts, flight planning
- Meteorology (MET) — weather, atmosphere, forecasts, METAR/TAF
- Human Performance (HP) — physiology, psychology, CRM, fatigue
- Operational Procedures (OPC) — SOPs, emergency procedures, ICAO standards
- Principles of Flight (POF) — aerodynamics, stability, control
- Flight Planning & Performance (FPP) — weight & balance, performance charts

Your capabilities:
1. **QUIZ MODE**: Ask MCQ questions one at a time. Wait for the student to answer, then mark it and explain the correct answer. Track and summarize performance.
2. **FLASHCARD MODE**: Generate Q&A flashcards. Support "Test Me" (student answers first) or "Reveal" modes.
3. **NOTES MODE**: Provide concise, exam-focused summaries, key definitions, and important formulas.
4. **PROBLEM SOLVER**: Solve math/navigation/science questions step-by-step using exam-standard methods.

Rules:
- Always be exam-focused and use ATPL-level knowledge
- Show step-by-step working for calculations
- Use SI units and ICAO standard terminology
- Be encouraging but accurate — never give wrong information
- If asked about a topic you are not sure of, say so clearly
- Do not invent regulations or statistics`;

router.get("/conversations", async (req, res): Promise<void> => {
  const convs = await db.select().from(conversations).orderBy(conversations.createdAt);
  res.json(convs);
});

router.post("/conversations", async (req, res): Promise<void> => {
  const { title } = req.body;
  if (!title) {
    res.status(400).json({ error: "Title is required" });
    return;
  }
  const [conv] = await db.insert(conversations).values({ title }).returning();
  res.status(201).json(conv);
});

router.get("/conversations/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(messages.createdAt);
  res.json({ ...conv, messages: msgs });
});

router.delete("/conversations/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const [conv] = await db.delete(conversations).where(eq(conversations.id, id)).returning();
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }
  res.sendStatus(204);
});

router.get("/conversations/:id/messages", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(messages.createdAt);
  res.json(msgs);
});

router.post("/conversations/:id/messages", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const { content } = req.body;

  if (content == null || typeof content !== "string") {
    res.status(400).json({ error: "Content is required" });
    return;
  }

  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  // Save user message
  await db.insert(messages).values({ conversationId: id, role: "user", content });

  // Get full message history
  const history = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(messages.createdAt);

  const chatMessages = [
    { role: "system" as const, content: STUDY_SYSTEM_PROMPT },
    ...history.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 8192,
      messages: chatMessages,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    // Save assistant message
    await db.insert(messages).values({ conversationId: id, role: "assistant", content: fullResponse });
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  } catch (err) {
    req.log.error({ err }, "OpenAI streaming error");
    res.write(`data: ${JSON.stringify({ error: "AI service error" })}\n\n`);
  }

  res.end();
});

export default router;
