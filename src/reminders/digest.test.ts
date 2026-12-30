import { describe, expect, it } from "vitest";
import { digestLetter, type DigestItem } from "./digest";

const url = "https://lendly.example/loans";
const item = (kind: DigestItem["kind"], title: string, due: string, fineCents = 0): DigestItem => ({
  kind,
  book: { title },
  loan: { dueAt: new Date(due + "T12:00:00Z") },
  fineCents,
});

describe("digestLetter", () => {
  it("lists final notices first, then overdue, then due soon", () => {
    const l = digestLetter({ name: "Ada" }, [
      item("due-soon", "Emma", "2025-03-10"),
      item("overdue", "Dune", "2025-03-01", 100),
      item("final", "Ulysses", "2025-02-20", 1000),
    ], url);
    const order = ["Ulysses", "Dune", "Emma"].map((t) => l.text.indexOf(t));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(l.kind).toBe("digest");
  });

  it("names the final notices in its subject, else counts the books", () => {
    expect(digestLetter({ name: "Ada" }, [item("final", "Dune", "2025-02-20")], url).subject).toBe(
      "Final notice: 1 book about to be charged as lost",
    );
    expect(
      digestLetter({ name: "Ada" }, [item("overdue", "Dune", "2025-03-01"), item("due-soon", "Emma", "2025-03-10")], url)
        .subject,
    ).toBe("2 library books need you");
  });

  it("adds the fines together, and says nothing of fines without any", () => {
    const owed = digestLetter({ name: "Ada" }, [item("overdue", "Dune", "2025-03-01", 125), item("overdue", "Emma", "2025-03-02", 100)], url);
    expect(owed.text).toContain("Fines so far: $2.25.");
    const none = digestLetter({ name: "Ada" }, [item("due-soon", "Emma", "2025-03-10")], url);
    expect(none.text).not.toContain("Fines");
  });

  it("escapes titles in the HTML", () => {
    const l = digestLetter({ name: "Ada" }, [item("overdue", "<script>", "2025-03-01")], url);
    expect(l.html).toContain("&lt;script&gt;");
    expect(l.html).not.toContain("<script>");
  });

  it("refuses an empty digest", () => {
    expect(() => digestLetter({ name: "Ada" }, [], url)).toThrow();
  });
});
