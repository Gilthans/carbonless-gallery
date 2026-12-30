export class Unauthorized extends Error {}

export function check(res: Response): Response {
  if (res.status === 401) throw new Unauthorized();
  return res;
}
