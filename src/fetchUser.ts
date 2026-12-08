export interface User {
	id: string;
	name: string;
}

/** Reads a user from the API. */
export async function fetchUser(id: string): Promise<User> {
	const res = await fetch(`/api/users/${encodeURIComponent(id)}`);
	if (!res.ok) throw new Error(`fetchUser ${id}: ${res.status}`);
	return (await res.json()) as User;
}
