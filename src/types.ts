export interface Invoice {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewInvoice = Omit<Invoice, "id" | "createdAt">;

export interface Customer {
  id: string;
  name: string;
  createdAt: string;
}

export interface Order {
  id: string;
  name: string;
  createdAt: string;
}

export type NewOrder = Omit<Order, "id" | "createdAt">;

export interface Product {
  id: string;
  name: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewPayment = Omit<Payment, "id" | "createdAt">;

export interface Refund {
  id: string;
  name: string;
  createdAt: string;
}

export interface Shipment {
  id: string;
  name: string;
  createdAt: string;
}

export type NewShipment = Omit<Shipment, "id" | "createdAt">;

export interface Warehouse {
  id: string;
  name: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewSupplier = Omit<Supplier, "id" | "createdAt">;

export interface Coupon {
  id: string;
  name: string;
  createdAt: string;
}

export interface Cart {
  id: string;
  name: string;
  createdAt: string;
}

export type NewCart = Omit<Cart, "id" | "createdAt">;

export interface Review {
  id: string;
  name: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewCategory = Omit<Category, "id" | "createdAt">;

export interface Brand {
  id: string;
  name: string;
  createdAt: string;
}

export interface Employee {
  id: string;
  name: string;
  createdAt: string;
}

export type NewEmployee = Omit<Employee, "id" | "createdAt">;

export interface Team {
  id: string;
  name: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewProject = Omit<Project, "id" | "createdAt">;

export interface Task {
  id: string;
  name: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  name: string;
  createdAt: string;
}

export type NewComment = Omit<Comment, "id" | "createdAt">;

export interface Attachment {
  id: string;
  name: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewNotification = Omit<Notification, "id" | "createdAt">;

export interface Webhook {
  id: string;
  name: string;
  createdAt: string;
}

export interface ApiKey {
  id: string;
  name: string;
  createdAt: string;
}

export type NewApiKey = Omit<ApiKey, "id" | "createdAt">;

export interface Session {
  id: string;
  name: string;
  createdAt: string;
}

export interface Role {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewRole = Omit<Role, "id" | "createdAt">;

export interface Permission {
  id: string;
  name: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  name: string;
  createdAt: string;
}

export type NewAuditLog = Omit<AuditLog, "id" | "createdAt">;

export interface Report {
  id: string;
  name: string;
  createdAt: string;
}

export interface Export {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewExport = Omit<Export, "id" | "createdAt">;

export interface Import {
  id: string;
  name: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  name: string;
  createdAt: string;
}

export type NewSubscription = Omit<Subscription, "id" | "createdAt">;

export interface Plan {
  id: string;
  name: string;
  createdAt: string;
}

export interface TaxRate {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewTaxRate = Omit<TaxRate, "id" | "createdAt">;

export interface Currency {
  id: string;
  name: string;
  createdAt: string;
}

export interface Region {
  id: string;
  name: string;
  createdAt: string;
}

export type NewRegion = Omit<Region, "id" | "createdAt">;

export interface Store {
  id: string;
  name: string;
  createdAt: string;
}

export interface GiftCard {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
}

export type NewGiftCard = Omit<GiftCard, "id" | "createdAt">;

export interface Return {
  id: string;
  name: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  name: string;
  createdAt: string;
}

export type NewTicket = Omit<Ticket, "id" | "createdAt">;

export interface Tag {
  id: string;
  name: string;
  createdAt: string;
}
