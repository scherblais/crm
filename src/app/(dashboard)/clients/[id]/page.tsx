import { CLIENTS } from "@/lib/mock";
import ClientDetailClient from "./client-client";

export function generateStaticParams() {
  return CLIENTS.map((c) => ({ id: c.id }));
}

export const dynamicParams = false;

export default function ClientDetailPage() {
  return <ClientDetailClient />;
}
