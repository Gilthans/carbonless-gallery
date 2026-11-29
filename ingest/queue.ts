/** The ingest queue: raw customer records, one shard per tenant range. */
export interface RawRecord {
	id: string;
	tenant: string;
	payload: Record<string, unknown>;
}

export interface IngestQueue {
	pull(shard: number, max: number): Promise<RawRecord[]>;
	ack(shard: number, ids: string[]): Promise<void>;
}
