import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pino from 'pino';
import { config } from './config.js';
import { HBaristaAgent } from './agent.js';

const log = pino({ name: 'hbarista' });
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'hbarista-agent' }));
app.post('/agent/execute', async (req, res) => {
  const message = String(req.body?.message || '');
  const confirmed = req.body?.confirmed !== false;
  const result = await new HBaristaAgent().execute(message, confirmed);
  res.status(result.ok ? 200 : 400).json(result);
});

app.listen(config.PORT, () => log.info(`HBarista server listening on :${config.PORT}`));
