# Enrichment

Each shard of the ingest queue has one **EnrichmentWorker**. It pulls raw records,
turns each into an Entity, and attaches the Entity's Roles from the shared RoleMap.

- An enriched entity carries `enrichedBy`: `enrichment-worker` or `backfiller`.
- The RoleMap is rebuilt hourly; the worker keeps a per-tenant `roleMapCache`.
- A Backfiller replays old entities of one shard through that shard's worker.
