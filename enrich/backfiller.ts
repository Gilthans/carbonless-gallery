import type { EnrichedEntity, Entity } from "./entity";
import type { EnrichmentWorker } from "./worker";

/** Replays old Entities of one shard through an EnrichmentWorker. */
export class Backfiller {
	constructor(
		private readonly worker: EnrichmentWorker,
		private readonly cursor: AsyncIterable<Entity>,
	) {}

	async run(sink: (e: EnrichedEntity) => Promise<void>): Promise<number> {
		let n = 0;
		for await (const entity of this.cursor) {
			const enriched = await this.worker.enrich(entity);
			await sink({ ...enriched, enrichedBy: "backfiller" });
			n++;
		}
		return n;
	}
}
