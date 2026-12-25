// Browser-side helper. Calls our own Next.js proxy (/api/admin/*),
// which adds the login token and forwards to Laravel.
export async function adminFetch<T = unknown>(path: string, init: RequestInit = {}) {
  let res: Response;
  try {
    res = await fetch(`/api/admin/${path}`, {
      ...init,
      headers: { Accept: "application/json", ...(init.headers ?? {}) },
    });
  } catch {
    return { ok: false, status: 0, data: {} as T };
  }

  if (res.status === 401) {
    window.location.href = "/login";
  }

  const text = await res.text();
  let data: T;
  try {
    // skips any PHP warning printed before the reply
    const start = res.ok ? 0 : Math.max(text.indexOf('{"'), 0);
    data = JSON.parse(text.slice(start)) as T;
  } catch {
    data = (res.ok ? {} : { message: text.slice(0, 300) || `Server error ${res.status}` }) as T;
  }

  return { ok: res.ok, status: res.status, data };
}