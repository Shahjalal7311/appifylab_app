const BASE_URL = process.env.API_URL || 'http://localhost:8802/api/app/v1';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Accept': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.errors?.error || data?.error || 'Request failed');
  return data;
}

export const api = {
  post: <T>(path: string, body: FormData | object) =>
    request<T>(path, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  get: <T>(path: string) => request<T>(path),
};
