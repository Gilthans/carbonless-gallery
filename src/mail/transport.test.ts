import { describe, expect, it, vi } from "vitest";
import type { Letter } from "../reminders/templates";
import { Transport } from "./transport";

const config = { host: "smtp.test", port: 25, from: "Lendly <noreply@lendly.example>" };
const letter: Letter = { kind: "overdue", subject: "Overdue: Dune", text: "Hi", html: "<p>Hi</p>" };
const refusal = (responseCode: number) => Object.assign(new Error("refused"), { responseCode });

function transport(...outcomes: (Error | null)[]) {
  const sendMail = vi.fn(async () => {
    const next = outcomes.shift();
    if (next) throw next;
    return {};
  });
  const slept: number[] = [];
  const t = new Transport(config, { sendMail } as never, async (ms) => {
    slept.push(ms);
  });
  return { t, sendMail, slept };
}

describe("Transport.sendLetter", () => {
  it("tags the letter and sets the desk as the reply address", async () => {
    const { t, sendMail } = transport(null);
    await t.sendLetter("ada@example.com", letter);
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "ada@example.com",
        replyTo: "desk@lendly.example",
        headers: { "X-Lendly-Letter": "overdue" },
      }),
    );
  });

  it("tries a transient refusal again, waiting longer each time", async () => {
    const { t, sendMail, slept } = transport(refusal(451), refusal(421), null);
    await t.sendLetter("ada@example.com", letter);
    expect(sendMail).toHaveBeenCalledTimes(3);
    expect(slept).toEqual([1000, 2000]);
  });

  it("gives up after four tries", async () => {
    const { t, sendMail } = transport(refusal(451), refusal(451), refusal(451), refusal(451), null);
    await expect(t.sendLetter("ada@example.com", letter)).rejects.toThrow("refused");
    expect(sendMail).toHaveBeenCalledTimes(4);
  });

  it("never tries a permanent refusal again", async () => {
    const { t, sendMail, slept } = transport(refusal(550));
    await expect(t.sendLetter("nobody@example.com", letter)).rejects.toThrow("refused");
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(slept).toEqual([]);
  });
});
