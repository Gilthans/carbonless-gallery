import { today } from "../clock";
import { expireHolds } from "../holds/expire";
import { remindReaders } from "../holds/remind";

/** Runs at 02:00, one branch after another. */
export async function nightly(branch: string): Promise<void> {
	await expireHolds(branch, today(branch));
	await remindReaders(branch);
}
