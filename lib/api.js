export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ""

async function handleResponse(res) {
  const contentType = res.headers.get("content-type") || "";
  const isJSON = contentType.includes("application/json");
  const data = isJSON ? await res.json().catch(() => ({})) : await res.text();

  if (!res.ok) {
    let message = "Request failed";

    if (isJSON) {
      if (typeof data?.detail === "string") {
        message = data.detail;
      }
      else if (Array.isArray(data?.detail)) {
        message = data.detail.map((err) => {
          const field = err?.loc?.slice(1).join("."); 
          return field ? `${field}: ${err.msg}` : err.msg;
        }).join("; ");
      }
      else {
        message = data?.message || "Request failed";
      }
    } else {
      message = data || "Request failed";
    }

    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE_URL}${path}`
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  }
  const res = await fetch(url, { ...options, headers, cache: "no-store" })
  return handleResponse(res)
}
