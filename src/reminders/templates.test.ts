import { describe, expect, it } from "vitest";
import { letter, sentence } from "./templates";

const due = { dueAt: new Date("2025-03-05T12:00:00Z") };
const url = "https://lendly.example/loans";

describe("letter", () => {
  it("names the book and the due day", () => {
    const l = letter("due-soon", { name: "Ada" }, { title: "Dune" }, due, 0, url);
    expect(l.subject).toBe("Due soon: Dune");
    expect(l.text).toContain('"Dune" is due back on 5 Mar 2025.');
    expect(l.text).not.toContain("fine");
  });

  it("says the fine so far once there is one", () => {
    const l = letter("overdue", { name: "Ada" }, { title: "Dune" }, due, 125, url);
    expect(l.text).toContain("The fine so far is $1.25.");
  });

  it("escapes names and titles in the HTML", () => {
    const l = letter("final", { name: "<Ada>" }, { title: 'A "B" & C' }, due, 0, url);
    expect(l.html).toContain("&lt;Ada&gt;");
    expect(l.html).toContain("A &quot;B&quot; &amp; C");
    expect(l.html).not.toContain("<Ada>");
  });
});

describe("sentence", () => {
  it("warns of the lost charge only in a final notice", () => {
    expect(sentence("final", "Dune", "5 Mar 2025")[0]).toContain("charged as lost");
    expect(sentence("overdue", "Dune", "5 Mar 2025")[0]).not.toContain("lost");
  });
});
