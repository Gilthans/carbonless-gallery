import nodemailer from "nodemailer";
import type { Config } from "../config";
import type { Letter } from "../reminders/templates";

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

/** What sends a reminder letter: SMTP here, a folder in development (outbox.ts). */
export interface LetterSender {
  sendLetter(to: string, letter: Letter): Promise<void>;
}

type Smtp = Pick<nodemailer.Transporter, "sendMail">;

/** SMTP answers 4xx for "try again later": a full mailbox, greylisting, a busy server. */
function transient(error: unknown): boolean {
  const code = (error as { responseCode?: number } | null)?.responseCode;
  return code !== undefined && code >= 400 && code < 500;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export class Transport implements LetterSender {
  private readonly smtp: Smtp;

  constructor(
    private readonly config: Config["mail"],
    smtp?: Smtp,
    private readonly sleep: (ms: number) => Promise<void> = wait,
  ) {
    this.smtp = smtp ?? nodemailer.createTransport({ host: config.host, port: config.port });
  }

  async send(mail: Mail): Promise<void> {
    await this.smtp.sendMail({ from: this.config.from, ...mail });
  }

  /**
   * Sends a letter, tagged so replies reach the desk, not the void. A
   * transient refusal is tried again after 1, 2 and 4 seconds; a permanent
   * one (5xx: no such mailbox) throws at once.
   */
  async sendLetter(to: string, letter: Letter): Promise<void> {
    const mail = {
      from: this.config.from,
      to,
      replyTo: "desk@lendly.example",
      subject: letter.subject,
      text: letter.text,
      html: letter.html,
      headers: { "X-Lendly-Letter": letter.kind },
    };
    for (let attempt = 0; ; attempt++) {
      try {
        await this.smtp.sendMail(mail);
        return;
      } catch (error) {
        if (!transient(error) || attempt >= 3) throw error;
        await this.sleep(1000 * 2 ** attempt);
      }
    }
  }
}
