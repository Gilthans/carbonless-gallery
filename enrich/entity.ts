import type { RawRecord } from "../ingest/queue";

/** One customer record as ingested, before enrichment. */
export interface Entity {
	id: string;
	tenant: string;
	fields: Record<string, unknown>;
}

/** An Entity after the EnrichmentWorker attached its Roles. */
export interface EnrichedEntity extends Entity {
	roles: Role[];
	enrichedBy: "enrichment-worker" | "backfiller";
}

/** A permission bundle an Entity holds in one tenant. */
export interface Role {
	name: string;
	tenant: string;
	grants: string[];
}

export function toEntity(r: RawRecord): Entity {
	return { id: r.id, tenant: r.tenant, fields: r.payload };
}
