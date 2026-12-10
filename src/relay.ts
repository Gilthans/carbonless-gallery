export async function deliver(d: string): Promise<boolean> {
  const r = await fetch(d, { keepalive: true });
  if (!r.ok) throw new Error(String(r.status));
  return true;
}
