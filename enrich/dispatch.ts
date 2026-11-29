import type { IngestQueue } from "../ingest/queue";
import { Backfiller } from "./backfiller";
import type { EnrichedEntity, Entity } from "./entity";
import { RoleMap } from "./roleMap";
import { EnrichmentWorker } from "./worker";

/** Starts one EnrichmentWorker per shard, and a Backfiller where a cursor is given. */
export function startWorkers(
	queue: IngestQueue,
	shards: number,
	loadRoles: ConstructorParameters<typeof RoleMap>[0],
	sink: (e: EnrichedEntity) => Promise<void>,
	backfill: Map<number, AsyncIterable<Entity>> = new Map(),
): EnrichmentWorker[] {
	const roleMap = new RoleMap(loadRoles);
	const workers: EnrichmentWorker[] = [];
	for (let shard = 0; shard < shards; shard++) {
		const w = new EnrichmentWorker(roleMap, queue, shard);
		workers.push(w);
		const cursor = backfill.get(shard);
		if (cursor) void new Backfiller(w, cursor).run(sink);
	}
	return workers;
}
