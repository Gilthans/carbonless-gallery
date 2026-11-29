def fetch(client, url):
    return client.get(url, headers=default_headers())
