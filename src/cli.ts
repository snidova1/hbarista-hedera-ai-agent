import { Command } from 'commander';
import chalk from 'chalk';
import { HBaristaAgent } from './agent.js';

const program = new Command();
program.name('hbarista').description('Hedera AI commerce agent').version('1.0.0');

program.command('pay')
  .argument('<message...>', 'natural language payment request')
  .option('--no-confirm', 'parse and evaluate but do not execute')
  .action(async (parts: string[], opts: { confirm: boolean }) => {
    const agent = new HBaristaAgent();
    const result = await agent.execute(parts.join(' '), opts.confirm);
    console.log(chalk.cyan('\nReasoning trace'));
    for (const step of result.reasoningTrace) console.log(chalk.gray(`• ${step}`));
    if (!result.ok) {
      console.error(chalk.red(`\nRejected: ${result.error}`));
      process.exitCode = 1;
      return;
    }
    console.log(chalk.green('\nTransaction receipt'));
    console.log(JSON.stringify(result.receipt, null, 2));
  });

program.command('chat')
  .argument('[message...]', 'optional single message')
  .action(async (parts?: string[]) => {
    const msg = parts?.join(' ') || 'Pay 3 HBAR to 0.0.1234567 for invoice demo';
    const agent = new HBaristaAgent();
    console.log(JSON.stringify(await agent.execute(msg, true), null, 2));
  });

program.parse();
