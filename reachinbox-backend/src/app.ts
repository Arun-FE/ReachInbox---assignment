import express from 'express';
import { json } from 'express';
import { syncRouter } from './routes/syncRoutes';
import { emailRouter } from './routes/emailRoutes';

export const app = express();
app.use(json());

app.use('/sync', syncRouter);
app.use('/emails', emailRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
