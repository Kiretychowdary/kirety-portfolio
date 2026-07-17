"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import type { Channel } from "pusher-js";
import { getPusherClient, CHANNELS } from "@/lib/pusher/client";

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const client = getPusherClient();
    if (!client) return;

    const channel: Channel = client.subscribe(CHANNELS.presence);

    function updateCount() {
      const members = (channel as unknown as { members?: { count: number } }).members;
      if (members) setCount(members.count);
    }

    channel.bind("pusher:subscription_succeeded", updateCount);
    channel.bind("pusher:member_added", updateCount);
    channel.bind("pusher:member_removed", updateCount);

    return () => {
      channel.unbind("pusher:subscription_succeeded", updateCount);
      channel.unbind("pusher:member_added", updateCount);
      channel.unbind("pusher:member_removed", updateCount);
      client.unsubscribe(CHANNELS.presence);
    };
  }, []);

  if (count === null) return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
      <Users size={12} />
      {count} {count === 1 ? "visitor" : "visitors"} online
    </span>
  );
}
