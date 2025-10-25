import { Router } from "express";
import { listEmails } from "../controllers/emailController";

export const emailRouter = Router();
emailRouter.get("/", listEmails);
