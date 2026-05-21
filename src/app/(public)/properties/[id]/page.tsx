import { PROPERTIES } from "@/lib/mock";
import PropertyDeliveryClient from "./delivery-client";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export default function PropertyDeliveryPage() {
  return <PropertyDeliveryClient />;
}
