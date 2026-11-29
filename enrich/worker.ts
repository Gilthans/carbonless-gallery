import type { IngestQueue } from "../ingest/queue";
import { type EnrichedEntity, type Entity, toEntity } from "./entity";
import type { RoleMap } from "./roleMap";

// An enricher never writes a Role it didn't read from the RoleMap.
export class EnrichmentWorker {
	private roleMapCache = new Map<string, EnrichedEntity["roles"]>();

	constructor(
		private readonly roleMap: RoleMap,
		private readonly queue: IngestQueue,
		private readonly shard: number,
	) {}

	async enrich(e: Entity): Promise<EnrichedEntity> {
		let roles = this.roleMapCache.get(e.tenant);
		if (!roles) {
			roles = await this.roleMap.rolesFor(e.tenant);
			this.roleMapCache.set(e.tenant, roles);
		}
		return { ...e, roles, enrichedBy: "enrichment-worker" };
	}

	async tick(sink: (e: EnrichedEntity) => Promise<void>): Promise<number> {
		const batch = await this.queue.pull(this.shard, 100);
		for (const record of batch) await sink(await this.enrich(toEntity(record)));
		await this.queue.ack(this.shard, batch.map((r) => r.id));
		return batch.length;
	}
}
