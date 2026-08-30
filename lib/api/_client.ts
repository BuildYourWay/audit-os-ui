/**
 * Tiny artificial latency so loading states are observable.
 * Replace with a real HTTP client (fetch / axios / generated SDK) when wiring a backend.
 */
export function delay(ms = 120): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
