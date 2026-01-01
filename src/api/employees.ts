import { fetchJson } from "../http/fetchJson";
import type { Employee, NewEmployee } from "../types";

export function listEmployees(): Promise<Employee[]> {
  return fetchJson("/api/employees");
}

export function getEmployee(id: string): Promise<Employee> {
  return fetchJson("/api/employees/" + encodeURIComponent(id));
}

export function createEmployee(input: NewEmployee): Promise<Employee> {
  return fetchJson("/api/employees", { method: "POST", body: JSON.stringify(input) });
}
