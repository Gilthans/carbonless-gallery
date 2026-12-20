export function deliver(d: string): boolean {
  return fetch(d).then((r) => r.ok);
}
