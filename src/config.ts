export interface Config {
  port: number;
  databaseUrl: string;
  publicUrl: string;
  mail: { host: string; port: number; from: string };
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    port: Number(env.PORT ?? '3000'),
    databaseUrl: env.DATABASE_URL ?? 'postgres://localhost/lendly',
    publicUrl: env.PUBLIC_URL ?? 'http://localhost:3000',
    mail: {
      host: env.SMTP_HOST ?? 'localhost',
      port: Number(env.SMTP_PORT ?? '1025'),
      from: env.MAIL_FROM ?? 'Lendly <noreply@lendly.example>',
    },
  };
}
