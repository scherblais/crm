export type OrderStatus =
  | "pending"
  | "scheduled"
  | "shooting"
  | "editing"
  | "delivered"
  | "paid";

export const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "scheduled",
  "shooting",
  "editing",
  "delivered",
  "paid",
];

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Pending",
  scheduled: "Scheduled",
  shooting: "Shooting",
  editing: "Editing",
  delivered: "Delivered",
  paid: "Paid",
};

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";

export const INVOICE_STATUS_LABEL: Record<InvoiceStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  paid: "Paid",
  overdue: "Overdue",
};

export type PropertyStatus =
  | "active"
  | "pending"
  | "sold"
  | "off-market"
  | "draft";

export type ServiceCategory =
  | "photo"
  | "video"
  | "aerial"
  | "tour"
  | "floorplan"
  | "twilight";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  price: number;
  duration: number;
  active: boolean;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  brokerage: string;
  avatarSeed: string;
  joinedAt: string;
}

export interface Photographer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarSeed: string;
  specialties: ServiceCategory[];
  active: boolean;
}

export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  beds: number;
  baths: number;
  sqft: number;
  listPrice: number;
  clientId: string;
  status: PropertyStatus;
  coverPhotoSeed: number;
  photoSeeds: number[];
  hasVideo: boolean;
  hasTour: boolean;
  hasFloorPlan: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  number: number;
  propertyId: string;
  clientId: string;
  photographerId: string;
  serviceIds: string[];
  status: OrderStatus;
  scheduledAt: string;
  durationMin: number;
  total: number;
  notes?: string;
  createdAt: string;
  deliveredAt?: string;
}

export interface Invoice {
  id: string;
  number: number;
  orderId: string;
  clientId: string;
  amount: number;
  status: InvoiceStatus;
  issuedAt: string;
  dueAt: string;
  paidAt?: string;
}

export interface ActivityItem {
  id: string;
  kind: "order_created" | "delivered" | "paid" | "scheduled" | "shot_complete";
  orderId: string;
  actorName: string;
  at: string;
}
