import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Letter } from "../reminders/templates";
import type { LetterSender } from "./transport";

/**
 * Development's transport: each letter is written to `dir` as a text file
 * with its headers, and its HTML beside it, so letters can be read without
 * an SMTP server. The server picks it when SMTP_HOST is "outbox".
 */
export class OutboxTransport implements LetterSender {
  private count = 0;

  constructor(
    private readonly dir: string,
    private readonly now: () => Date = () => new Date(),
  ) {}

  async sendLetter(to: string, letter: Letter): Promise<void> {
    await mkdir(this.dir, { recursive: true });
    this.count++;
    const stamp = this.now().toISOString().replace(/[:.]/g, "-");
    const name = stamp + "-" + String(this.count).padStart(3, "0") + "-" + letter.kind;
    const head = ["To: " + to, "Subject: " + letter.subject, "X-Lendly-Letter: " + letter.kind];
    await writeFile(join(this.dir, name + ".txt"), head.join("\n") + "\n\n" + letter.text);
    await writeFile(join(this.dir, name + ".html"), letter.html);
  }
}
