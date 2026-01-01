import { db } from "../db";

export interface Hold {
	id: number;
	reader: string;
	title: string;
	branch: string;
	/** The last day it waits on the shelf, YYYY-MM-DD at its branch. */
	lastDay: string;
	/** When its reader was told that the day is near. */
	remindedAt: Date | null;
}

/** The holds of `branch` still on the shelf whose last day is `day`. */
export const holdsLapsingOn = (branch: string, day: string) =>
	db.all<Hold>(
		"select * from holds where branch = ? and last_day = ? and picked_up_at is null",
		branch,
		day,
	);
