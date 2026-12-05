import { useEffect, useState } from "react";
import { fetchOrders, type Order } from "./orders";
import { ErrorMessage } from "./ErrorMessage";
import styles from "./OrderList.module.css";

export function OrderList() {
	const [orders, setOrders] = useState<Order[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchOrders()
			.then(setOrders)
			.catch((e: Error) => setError(e.message))
			.finally(() => setLoading(false));
	}, []);

	if (loading) return <p className={styles.muted}>Loading…</p>;
	if (error) return <ErrorMessage>{error}</ErrorMessage>;

	return (
		<table className={styles.table}>
			<thead>
				<tr>
					<th>Order</th>
					<th>Customer</th>
					<th>Total</th>
				</tr>
			</thead>
			<tbody>
				{orders.map((o) => (
					<tr key={o.id}>
						<td>{o.id}</td>
						<td>{o.customer}</td>
						<td>{o.total.toFixed(2)}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
