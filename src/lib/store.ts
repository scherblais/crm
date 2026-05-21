"use client";

import { create } from "zustand";
import type {
  Client,
  Invoice,
  Order,
  OrderStatus,
  Photographer,
  Property,
  Service,
  ActivityItem,
} from "@/lib/types";
import {
  CLIENTS,
  INVOICES,
  ORDERS,
  PHOTOGRAPHERS,
  PROPERTIES,
  SERVICES,
  ACTIVITY,
} from "@/lib/mock";

interface CrmState {
  clients: Client[];
  photographers: Photographer[];
  services: Service[];
  properties: Property[];
  orders: Order[];
  invoices: Invoice[];
  activity: ActivityItem[];

  getClient: (id: string) => Client | undefined;
  getPhotographer: (id: string) => Photographer | undefined;
  getService: (id: string) => Service | undefined;
  getProperty: (id: string) => Property | undefined;
  getOrder: (id: string) => Order | undefined;
  getInvoice: (id: string) => Invoice | undefined;

  ordersForClient: (clientId: string) => Order[];
  ordersForProperty: (propertyId: string) => Order[];

  createOrder: (
    input: Omit<Order, "id" | "number" | "createdAt"> & Partial<Pick<Order, "id">>,
  ) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  toggleServiceActive: (serviceId: string) => void;
}

let nextOrderNumber = Math.max(...ORDERS.map((o) => o.number)) + 1;
let nextOrderId = ORDERS.length + 1;

export const useCrm = create<CrmState>((set, get) => ({
  clients: CLIENTS,
  photographers: PHOTOGRAPHERS,
  services: SERVICES,
  properties: PROPERTIES,
  orders: ORDERS,
  invoices: INVOICES,
  activity: ACTIVITY,

  getClient: (id) => get().clients.find((c) => c.id === id),
  getPhotographer: (id) => get().photographers.find((p) => p.id === id),
  getService: (id) => get().services.find((s) => s.id === id),
  getProperty: (id) => get().properties.find((p) => p.id === id),
  getOrder: (id) => get().orders.find((o) => o.id === id),
  getInvoice: (id) => get().invoices.find((i) => i.id === id),

  ordersForClient: (clientId) =>
    get().orders.filter((o) => o.clientId === clientId),
  ordersForProperty: (propertyId) =>
    get().orders.filter((o) => o.propertyId === propertyId),

  createOrder: (input) => {
    const id = `ord-${nextOrderId++}`;
    const number = nextOrderNumber++;
    const order: Order = {
      ...input,
      id,
      number,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ orders: [order, ...state.orders] }));
    return order;
  },

  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status } : o,
      ),
    }));
  },

  toggleServiceActive: (serviceId) => {
    set((state) => ({
      services: state.services.map((s) =>
        s.id === serviceId ? { ...s, active: !s.active } : s,
      ),
    }));
  },
}));
