import { Router, type IRouter } from "express";
import healthRouter from "./health";
import openaiRouter from "./openai";
import studyRouter from "./study";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/openai", openaiRouter);
router.use("/study", studyRouter);

export default router;
