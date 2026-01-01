import { http } from "../http/client";
import type { Coupon } from "../types";

export function listCoupons(): Promise<Coupon[]> {
  return http.get<Coupon[]>("/api/coupons");
}

export function getCoupon(id: string): Promise<Coupon> {
  return http.get<Coupon>("/api/coupons/" + encodeURIComponent(id));
}

export function deleteCoupon(id: string): Promise<void> {
  return http.delete("/api/coupons/" + encodeURIComponent(id));
}
