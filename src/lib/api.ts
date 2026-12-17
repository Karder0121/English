"use client";
import { useCallback, useEffect, useState } from "react";

export async function api<T>(url: string, body?: unknown): Promise<T> {
  const r = await fetch(url, body === undefined ? {} : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw Object.assign(new Error(e.error ?? "Lỗi máy chủ"), { status: r.status });
  }
  return r.json();
}

export function useApi<T>(url: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<{ message: string; status?: number } | null>(null);
  const [loading, setLoading] = useState(!!url);
  const load = useCallback(() => {
    if (!url) return Promise.resolve();
    return Promise.resolve().then(() => setLoading(true)).then(() => api<T>(url))
      .then((d) => { setData(d); setError(null); })
      .catch((e) => setError({ message: e.message, status: e.status }))
      .finally(() => setLoading(false));
  }, [url]);
  useEffect(() => { load(); }, [load]);
  return { data, error, loading, reload: load };
}
