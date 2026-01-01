import { mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OutboxTransport } from "./outbox";

describe("OutboxTransport", () => {
  it("writes each letter as text and HTML, in the order sent", async () => {
    const dir = await mkdtemp(join(tmpdir(), "outbox-"));
    const outbox = new OutboxTransport(dir, () => new Date("2025-03-06T09:00:00Z"));
    await outbox.sendLetter("ada@example.com", { kind: "overdue", subject: "Overdue: Dune", text: "Hi Ada", html: "<p>Hi Ada</p>" });
    await outbox.sendLetter("bo@example.com", { kind: "final", subject: "Final notice: Emma", text: "Hi Bo", html: "<p>Hi Bo</p>" });
    const files = (await readdir(dir)).sort();
    expect(files).toEqual([
      "2025-03-06T09-00-00-000Z-001-overdue.html",
      "2025-03-06T09-00-00-000Z-001-overdue.txt",
      "2025-03-06T09-00-00-000Z-002-final.html",
      "2025-03-06T09-00-00-000Z-002-final.txt",
    ]);
    const text = await readFile(join(dir, files[1] as string), "utf8");
    expect(text).toBe("To: ada@example.com\nSubject: Overdue: Dune\nX-Lendly-Letter: overdue\n\nHi Ada");
  });
});
