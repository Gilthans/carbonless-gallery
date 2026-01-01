export interface Config {
  port: number;
  databaseUrl: string;
  logLevel: "debug" | "info" | "warn";
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    port: Number(env.PORT ?? 8080),
    databaseUrl: env.DATABASE_URL ?? "postgres://localhost/shelf",
    logLevel: (env.LOG_LEVEL as Config["logLevel"]) ?? "info",
  };
}
