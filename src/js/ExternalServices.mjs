const baseURL = import.meta.env.VITE_SERVER_URL;

async function convertToJson(res) {
  if (!res.ok) {
    throw { name: 'servicesError', message: `HTTP ${res.status}: ${res.statusText}` };
  }
  const jsonResponse = await res.json();
  return jsonResponse;
}

export default class ExternalServices {
  constructor() {
    // this.category = category;
    // this.path = `../public/json/${this.category}.json`;
  }
  async getData(category) {
    const url = `${baseURL}products/search/s~${category}`;
    try {
      const response = await fetch(url);
      const data = await convertToJson(response);
      return data.Result;
    } catch (error) {
      console.warn("API unavailable, loading from local cache:", error.message);
      // Fallback to local JSON files
      try {
        const categoryLower = category.toLowerCase();
        const localResponse = await fetch(`/json/${categoryLower}.json`);
        if (!localResponse.ok) {
          throw new Error(`Category "${category}" not found. Available: tents, backpacks, sleeping-bags, hammocks`);
        }
        // Server may return HTML (e.g. SPA index) for missing files instead of 404
        const contentType = localResponse.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error(`Category "${category}" not found (no data file). Available: tents, backpacks, sleeping-bags, hammocks`);
        }
        const localData = await convertToJson(localResponse);
        console.log(`✓ Loaded ${Array.isArray(localData) ? localData.length : localData.Result?.length ?? 0} products from cache`);
        // Local JSON is an array, not an object with Result property
        return Array.isArray(localData) ? localData : (localData.Result ?? []);
      } catch (localError) {
        console.error("Error fetching local JSON:", localError);
        throw new Error(`Failed to load products for category "${category}". ${localError.message}`);
      }
    }
  }
  async findProductById(id) {
    const url = `${baseURL}product/${id}`;
    try {
      const response = await fetch(url);
      const data = await convertToJson(response);
      return data.Result;
    } catch (error) {
      console.error("Error fetching product by ID from API:", error);
      throw error;
    }
  }

  async checkout(payload) {
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    };

    const response = await fetch(`${baseURL}checkout`, options);
    const data = await convertToJson(response);
    return data;
  }
}
