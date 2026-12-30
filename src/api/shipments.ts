import { http } from "../http/client";
import type { Shipment, NewShipment } from "../types";

export function listShipments(): Promise<Shipment[]> {
  return http.get<Shipment[]>("/api/shipments");
}

export function getShipment(id: string): Promise<Shipment> {
  return http.get<Shipment>("/api/shipments/" + encodeURIComponent(id));
}

export function createShipment(input: NewShipment): Promise<Shipment> {
  return http.post<Shipment>("/api/shipments", input);
}

export function deleteShipment(id: string): Promise<void> {
  return http.delete("/api/shipments/" + encodeURIComponent(id));
}
