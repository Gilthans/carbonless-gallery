export function guard(a: boolean, b: boolean) {
	start();
	if (a && b) {
		f();
		h();
	}
	end();
}
