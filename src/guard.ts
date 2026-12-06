export function guard(a: boolean, b: boolean) {
	start();
	if (a) {
		if (b) {
			f();
			h();
		}
	}
	end();
}
