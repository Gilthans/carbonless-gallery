export interface Config {
  port: number;
  databaseUrl: string;
  publicUrl: string;
  mail: { host: string; port: number; from: string };
  fines: {
    centsPerDay: number;
    graceDays: number;
    capCents: number;
    reminderDays: number[];
  };
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    port: Number(env.PORT ?? "3000"),
    databaseUrl: env.DATABASE_URL ?? "postgres://localhost/lendly",
    publicUrl: env.PUBLIC_URL ?? "http://localhost:3000",
    mail: {
      host: env.SMTP_HOST ?? "localhost",
      port: Number(env.SMTP_PORT ?? "1025"),
      from: env.MAIL_FROM ?? "Lendly <noreply@lendly.example>",
    },
    fines: {
      centsPerDay: Number(env.FINE_CENTS_PER_DAY ?? "25"),
      graceDays: Number(env.FINE_GRACE_DAYS ?? "2"),
      capCents: Number(env.FINE_CAP_CENTS ?? "1000"),
      reminderDays: (env.REMINDER_DAYS ?? "-2,1,7").split(",").map(Number),
    },
  };
}
