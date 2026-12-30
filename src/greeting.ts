export function greeting(name: string, excited = false): string {
	return `Hello, ${name}${excited ? "!" : ""}`;
}
