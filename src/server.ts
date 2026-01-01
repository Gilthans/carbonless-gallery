import express from "express";
import { loadConfig } from "./config";
import { accessLog, rateLimit, requestId } from "./api/middleware";
import { routes } from "./api/routes";

const config = loadConfig();
const app = express();
app.use(requestId);
app.use(accessLog);
app.use("/api", rateLimit(config.rateLimit));
app.use("/api", routes);
app.listen(config.port);
