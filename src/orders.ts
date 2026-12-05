export interface Order {
	id: string;
	customer: string;
	total: number;
}

export async function fetchOrders(): Promise<Order[]> {
	const response = await fetch("/api/orders");
	if (!response.ok) throw new Error(`orders: ${response.status}`);
	return response.json();
}
