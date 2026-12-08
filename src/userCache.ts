import { fetchUser, type User } from "./fetchUser";

const cache = new Map<string, Promise<User>>();

/** fetchUser, once per id. */
export function cachedUser(id: string): Promise<User> {
	let user = cache.get(id);
	if (!user) {
		user = fetchUser(id);
		cache.set(id, user);
	}
	return user;
}
