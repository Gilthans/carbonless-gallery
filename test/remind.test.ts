import { expect, it } from "vitest";
import { remindReaders } from "../src/holds/remind";
import { outbox, seedHold } from "./helpers";

it("mails the reader the night before the last day", async () => {
	await seedHold({ title: "The Salt Orchard", lapsesIn: 1 });
	await seedHold({ title: "Nine Quiet Rooms", lapsesIn: 2 });
	expect(await remindReaders("mill-street")).toBe(1);
	expect(outbox()[0]?.subject).toBe("Last day tomorrow: The Salt Orchard");
});

it("reminds once, however often the job runs", async () => {
	await seedHold({ lapsesIn: 1 });
	await remindReaders("mill-street");
	expect(await remindReaders("mill-street")).toBe(0);
	expect(outbox()).toHaveLength(1);
});

it("leaves out a hold that was picked up", async () => {
	await seedHold({ lapsesIn: 1, pickedUp: true });
	expect(await remindReaders("mill-street")).toBe(0);
});
