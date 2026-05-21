import { ORDERS } from "@/lib/mock";
import OrderDetailClient from "./order-client";

export function generateStaticParams() {
  return ORDERS.map((o) => ({ id: o.id }));
}

export const dynamicParams = false;

export default function OrderDetailPage() {
  return <OrderDetailClient />;
}
