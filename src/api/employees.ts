import { http } from "../http/client";
import type { Employee, NewEmployee } from "../types";

export function listEmployees(): Promise<Employee[]> {
  return http.get<Employee[]>("/api/employees");
}

export function getEmployee(id: string): Promise<Employee> {
  return http.get<Employee>("/api/employees/" + encodeURIComponent(id));
}

export function createEmployee(input: NewEmployee): Promise<Employee> {
  return http.post<Employee>("/api/employees", input);
}
