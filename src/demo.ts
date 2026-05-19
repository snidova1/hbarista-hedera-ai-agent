import { HBaristaAgent } from './agent.js';

const agent = new HBaristaAgent();
const prompt = 'Pay 3 HBAR to 0.0.1234567 for invoice-1042 design milestone';
const result = await agent.execute(prompt, true);
console.log(JSON.stringify(result, null, 2));
