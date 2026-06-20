const BASE_URL = process.env.NEXT_PUBLIC_CMS_BASE_URL;

export interface APIError {
  message: string;
  status: number;
}

export async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!BASE_URL) {
    throw new Error("NEXT_PUBLIC_CMS_BASE_URL is not defined in .env.local");
  }

  const url = `${BASE_URL}${endpoint}`;

  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Opsional: Jika CMS membutuhkan Authorization Token
  // const token = process.env.CMS_API_TOKEN;
  // if (token) {
  //   headers.set("Authorization", `Bearer ${token}`);
  // }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Handle HTTP errors (404, 500, dll)
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.message || response.statusText;
      
      throw {
        message: errorMessage,
        status: response.status,
      } as APIError;
    }

    // Parsing hasil response ke JSON
    const data = await response.json();
    return data as T;
    
  } catch (error) {
    // Tangkap error network atau error dari blok if (!response.ok) di atas
    console.error(`[API Client Error] ${endpoint}:`, error);
    throw error;
  }
}