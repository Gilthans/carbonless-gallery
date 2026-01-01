import { queue } from "./queue";

/** Queues a mail. A bounce is the mail worker's to log: it never throws here. */
export async function sendMail(
	to: string,
	subject: string,
	body: string,
): Promise<void> {
	await queue.push({ to, subject, body });
}
