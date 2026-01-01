import { fetchJson } from "../http/fetchJson";
import type { Shipment, NewShipment } from "../types";

export function listShipments(): Promise<Shipment[]> {
  return fetchJson("/api/shipments");
}

export function getShipment(id: string): Promise<Shipment> {
  return fetchJson("/api/shipments/" + encodeURIComponent(id));
}

export function createShipment(input: NewShipment): Promise<Shipment> {
  return fetchJson("/api/shipments", { method: "POST", body: JSON.stringify(input) });
}

export function deleteShipment(id: string): Promise<void> {
  return fetchJson("/api/shipments/" + encodeURIComponent(id), { method: "DELETE" });
}
