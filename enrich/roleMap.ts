import type { Role } from "./entity";

/** Tenant → Role lookup, rebuilt hourly from the roles table. */
export class RoleMap {
	private byTenant = new Map<string, Role[]>();
	private builtAt = 0;

	constructor(private readonly load: () => Promise<Role[]>) {}

	async rolesFor(tenant: string): Promise<Role[]> {
		if (Date.now() - this.builtAt > 3_600_000) await this.rebuild();
		return this.byTenant.get(tenant) ?? [];
	}

	private async rebuild(): Promise<void> {
		const roles = await this.load();
		this.byTenant.clear();
		for (const role of roles) {
			const list = this.byTenant.get(role.tenant) ?? [];
			list.push(role);
			this.byTenant.set(role.tenant, list);
		}
		this.builtAt = Date.now();
	}
}
