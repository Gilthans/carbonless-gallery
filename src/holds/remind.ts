import { closedOn } from "../branches";
import { addDays, today } from "../clock";
import { db } from "../db";
import { sendMail } from "../mail/send";
import { metrics } from "../metrics";
import { type Hold, holdsLapsingOn } from "./holds";

const subject = "Last day tomorrow: ";

/** Mails the readers of `branch` whose holds lapse tomorrow, once a hold. */
export async function remindReaders(branch: string): Promise<number> {
	const tomorrow = addDays(today(branch), 1);
	// Its holds wait until it opens again.
	if (await closedOn(branch, tomorrow)) return 0;
	let sent = 0;
	for (const hold of await holdsLapsingOn(branch, tomorrow)) {
		if (!(await claim(hold))) continue;
		await sendMail(hold.reader, subject + hold.title, letter(hold));
		sent++;
	}
	metrics.count("holds.reminded", sent, { branch });
	return sent;
}

/** Marks `hold` as reminded; false when a run before this one did. */
async function claim(hold: Hold): Promise<boolean> {
	const { changes } = await db.run(
		"update holds set reminded_at = now() where id = ? and reminded_at is null",
		hold.id,
	);
	return changes === 1;
}

const letter = (hold: Hold) =>
	[hold.title, "waits for you until tomorrow evening at", hold.branch].join(" ");
