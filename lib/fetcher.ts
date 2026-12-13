export class FetchError extends Error {
  constructor(
    message: string,
    public status: number,
    public info?: unknown,
  ) {
    super(message);
    this.name = "FetchError";
  }
}

export async function fetcher<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);

  if (!res.ok) {
    const info = await res.json().catch(() => null);
    throw new FetchError(res.statusText, res.status, info);
  }

  return res.json() as Promise<T>;
}
