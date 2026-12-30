import { describe, expect, it, vi } from "vitest";
import { createClient, HttpError } from "./client";

const reply = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status });

describe("http client", () => {
  it("sends JSON and parses the answer", async () => {
    const fetch = vi.fn(async () => reply(200, { id: "1" }));
    const http = createClient({ baseUrl: "https://api.test", fetch });
    await expect(http.post("/api/tags", { name: "a" })).resolves.toEqual({ id: "1" });
    expect(fetch).toHaveBeenCalledWith(
      "https://api.test/api/tags",
      expect.objectContaining({ method: "POST", body: '{"name":"a"}' }),
    );
  });

  it("retries a GET on a 503, up to its retries", async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(reply(503))
      .mockResolvedValueOnce(reply(503))
      .mockResolvedValueOnce(reply(200, []));
    const http = createClient({ fetch, retries: 2 });
    await expect(http.get("/api/tags")).resolves.toEqual([]);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it("never retries a write", async () => {
    const fetch = vi.fn(async () => reply(503));
    const http = createClient({ fetch, retries: 2 });
    await expect(http.post("/api/tags", {})).rejects.toBeInstanceOf(HttpError);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("throws the status and body of a 404 at once", async () => {
    const fetch = vi.fn(async () => reply(404, { error: "no such tag" }));
    const http = createClient({ fetch });
    await expect(http.get("/api/tags/x")).rejects.toMatchObject({
      status: 404,
      body: { error: "no such tag" },
    });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("answers a 204 with nothing", async () => {
    const http = createClient({ fetch: vi.fn(async () => reply(204)) });
    await expect(http.delete("/api/tags/x")).resolves.toBeUndefined();
  });
});
