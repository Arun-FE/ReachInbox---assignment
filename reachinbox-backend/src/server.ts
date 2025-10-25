import dotenv from 'dotenv';
dotenv.config();
import { app } from './app';
import { createEmailIndex } from './config/elastic';
import { log } from './utils/logger';

const PORT = process.env.PORT || 5000;

async function start() {
  await createEmailIndex();
  app.listen(PORT, () => log('Server running on', PORT));
}

start().catch(err => {
  console.error('Startup error', err);
  process.exit(1);
});
