import express from "express";
import { Pool } from "pg";
import { loadConfig } from "../config";
import { auth } from "./auth";
import { bookRoutes } from "./routes/books";
import { loanRoutes } from "./routes/loans";

const config = loadConfig();
const db = new Pool({ connectionString: config.databaseUrl });
const app = express();

app.use(express.json());
app.use(auth);
app.use("/api", bookRoutes(db));
app.use("/api", loanRoutes(db));

app.listen(config.port, () => {
  console.log("lendly on " + config.publicUrl);
});
