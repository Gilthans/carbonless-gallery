# Rate limits

Every client gets a bucket of requests that refills over time. A client
is its API key (`x-api-key`), else its address.

| Setting | Default | What it does |
| --- | --- | --- |
| `RATE_LIMIT_CAPACITY` | 60 | Requests a client can make at once |
| `RATE_LIMIT_REFILL` | 1 | Requests a client gets back per second |
| `TRUST_PROXY` | off | Read the address from `x-forwarded-for` |

A request over the limit gets `429 Too Many Requests` and is not
handled. Buckets live in the server's memory, so each instance counts on
its own.
