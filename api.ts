const BASE_URL = "https://script.google.com/macros/s/AKfycbzSuB4JwJZzQ-5Ye8xz_e_aJgdWgSBQ8EEMYFzMotE2cP0CdW2seFfKS8xyUY65-wA3/exec";

export async function apiCall(action: string, data: any = {}) {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      body: JSON.stringify({
        action,
        ...data,
      }),
    });

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    return { error: "Network error" };
  }
}