import express from "express";
import { Pool } from "pg";
import { loadConfig } from "../config";
import { FinesRepo } from "../db/fines";
import { LoansRepo } from "../db/loans";
import { OutboxTransport } from "../mail/outbox";
import { Transport } from "../mail/transport";
import { PrefsRepo } from "../reminders/preferences";
import { startReminders } from "../reminders/scheduler";
import { auth } from "./auth";
import { bookRoutes } from "./routes/books";
import { fineRoutes } from "./routes/fines";
import { loanRoutes } from "./routes/loans";

const config = loadConfig();
const db = new Pool({ connectionString: config.databaseUrl });
const app = express();

app.use(express.json());
app.use(auth);
app.use("/api", bookRoutes(db));
app.use("/api", loanRoutes(db, config.fines));
app.use("/api", fineRoutes(db, config.fines));

const prefs = new PrefsRepo(db);

startReminders({
  loans: new LoansRepo(db),
  fines: new FinesRepo(db),
  transport: config.mail.host === "outbox" ? new OutboxTransport("outbox") : new Transport(config.mail),
  book: async (id) => (await db.query("SELECT * FROM books WHERE id = $1", [id])).rows[0],
  member: async (id) => (await db.query("SELECT * FROM members WHERE id = $1", [id])).rows[0],
  prefs: (memberId) => prefs.get(memberId),
  config,
});

app.listen(config.port, () => {
  console.log("lendly on " + config.publicUrl);
});
