import { fetchJson } from "../http/fetchJson";
import type { Coupon } from "../types";

export function listCoupons(): Promise<Coupon[]> {
  return fetchJson("/api/coupons");
}

export function getCoupon(id: string): Promise<Coupon> {
  return fetchJson("/api/coupons/" + encodeURIComponent(id));
}

export function deleteCoupon(id: string): Promise<void> {
  return fetchJson("/api/coupons/" + encodeURIComponent(id), { method: "DELETE" });
}
