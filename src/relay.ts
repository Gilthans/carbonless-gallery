export async function deliver(d: string): Promise<boolean> {
  const r = await fetch(d, { keepalive: true });
  return r.ok;
}
