/**
 * Future API layer — replace implementations when backend is available.
 */
export async function apiGet<T>(path: string): Promise<T> {
  void path;
  throw new Error("apiGet is not implemented yet.");
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  void path;
  void body;
  throw new Error("apiPost is not implemented yet.");
}
