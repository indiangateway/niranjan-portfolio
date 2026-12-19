/** Uploads a file with progress reporting. Resolves with the stored media URL. */
export function uploadFile(file: File, onProgress: (pct: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload");
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      try {
        const j = JSON.parse(xhr.responseText);
        xhr.status < 300 ? resolve(j.url) : reject(new Error(j.error || "Upload failed"));
      } catch { reject(new Error("Upload failed")); }
    };
    xhr.onerror = () => reject(new Error("Network error"));
    const fd = new FormData(); fd.append("file", file);
    xhr.send(fd);
  });
}

export async function api<T>(url: string, method = "GET", body?: unknown): Promise<T> {
  const r = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { location.href = "/admin/login"; throw new Error("Session expired"); }
  if (!r.ok) throw new Error(j.error || `Request failed (${r.status})`);
  return j as T;
}
