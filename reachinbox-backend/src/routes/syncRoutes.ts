import { Router } from "express";
import { startSync, stopSync } from "../controllers/syncController";

export const syncRouter = Router();
syncRouter.post("/start", startSync);
syncRouter.post("/stop", stopSync);
