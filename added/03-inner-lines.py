def fetch(client, url, timeout, *extra):
    return client.get(
        url,
        timeout,
        *extra,
        headers=default_headers(),
    )
