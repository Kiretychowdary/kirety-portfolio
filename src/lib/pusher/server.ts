import PusherServer from "pusher";

let instance: PusherServer | null = null;

/** Returns null when Pusher env vars aren't configured yet, instead of throwing. */
export function getPusherServer(): PusherServer | null {
  const { PUSHER_APP_ID, PUSHER_SECRET, NEXT_PUBLIC_PUSHER_KEY, NEXT_PUBLIC_PUSHER_CLUSTER } =
    process.env;

  if (!PUSHER_APP_ID || !PUSHER_SECRET || !NEXT_PUBLIC_PUSHER_KEY || !NEXT_PUBLIC_PUSHER_CLUSTER) {
    return null;
  }

  if (!instance) {
    instance = new PusherServer({
      appId: PUSHER_APP_ID,
      key: NEXT_PUBLIC_PUSHER_KEY,
      secret: PUSHER_SECRET,
      cluster: NEXT_PUBLIC_PUSHER_CLUSTER,
      useTLS: true,
    });
  }

  return instance;
}
