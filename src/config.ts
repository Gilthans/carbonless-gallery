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
    rateLimit: {
      capacity: Number(env.RATE_LIMIT_CAPACITY ?? 60),
      refillPerSecond: Number(env.RATE_LIMIT_REFILL ?? 1),
      trustProxy: env.TRUST_PROXY === "1",
    },
  };
}
