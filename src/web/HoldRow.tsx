import type { Hold } from "../holds/holds";

export function HoldRow({ hold, tomorrow }: { hold: Hold; tomorrow: string }) {
	return (
		<li className="hold">
			<b>{hold.title}</b>
			<span>Waiting at {hold.branch}</span>
			{hold.lastDay === tomorrow && <em className="late">Last day tomorrow</em>}
			{hold.remindedAt && <em className="sent">Reminder sent</em>}
		</li>
	);
}
