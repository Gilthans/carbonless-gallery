export interface User {
	id: string;
	name: string;
}

/** Reads a user from the API, retrying once when the server is busy. */
export async function fetchUser(id: string): Promise<User> {
	let res = await fetch(`/api/users/${encodeURIComponent(id)}`);
	if (res.status === 503) {
		await new Promise((r) => setTimeout(r, 1000));
		res = await fetch(`/api/users/${encodeURIComponent(id)}`);
	}
	if (!res.ok) throw new Error(`fetchUser ${id}: ${res.status}`);
	return (await res.json()) as User;
}
