import nodemailer from "nodemailer";
import type { Config } from "../config";

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export class Transport {
  private readonly smtp: nodemailer.Transporter;

  constructor(private readonly config: Config["mail"]) {
    this.smtp = nodemailer.createTransport({ host: config.host, port: config.port });
  }

  async send(mail: Mail): Promise<void> {
    await this.smtp.sendMail({ from: this.config.from, ...mail });
  }
}
