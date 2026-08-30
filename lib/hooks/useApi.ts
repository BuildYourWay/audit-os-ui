"use client";

import * as React from "react";

export type ApiState<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
};

/**
 * Minimal data fetching hook. Re-fetches whenever `deps` change.
 *
 * Replace internals with SWR / react-query when wiring a real backend, or
 * keep as-is for a no-dependency baseline.
 */
export function useApi<T>(
  fn: () => Promise<T>,
  deps: React.DependencyList = [],
): ApiState<T> {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;
    // Resetting status when inputs change is the documented exception to
    // "no setState in effect" — we're synchronizing UI state with a new
    // request, not deriving state from props.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);
    fn()
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const refetch = React.useCallback(() => setTick((t) => t + 1), []);
  return { data, loading, error, refetch };
}
