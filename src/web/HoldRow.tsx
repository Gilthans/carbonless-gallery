import type { Hold } from "../holds/holds";

export function HoldRow({ hold }: { hold: Hold }) {
	return (
		<li className="hold">
			<b>{hold.title}</b>
			<span>Waiting at {hold.branch}</span>
		</li>
	);
}
