import type { Client } from "@/lib/types";
import { MockAvatar } from "@/components/mock-photo";

export function AgentCell({
  client,
  hint,
  size = 32,
}: {
  client: Client;
  hint?: string;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <MockAvatar
        seed={client.avatarSeed}
        name={client.name}
        size={size}
        className="shrink-0 rounded-full"
      />
      <div className="min-w-0">
        <p className="text-sm font-medium truncate">{client.name}</p>
        <p className="text-xs text-muted-foreground truncate">
          {hint ?? client.brokerage}
        </p>
      </div>
    </div>
  );
}
