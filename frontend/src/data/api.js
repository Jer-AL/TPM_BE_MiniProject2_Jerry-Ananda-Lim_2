const API_URL = "http://localhost:3000/api";

const request = async (path, options = {}) => {
    const headers = new Headers(options.headers);
    if (options.body !== undefined) {
        headers.set("Content-Type", "application/json");
    }

    let response;
    try {
        response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers,
            body: options.body === undefined ? undefined : JSON.stringify(options.body),
        });
    } catch {
        throw new Error("Cannot connect to the API. Make sure the backend is running.");
    }

    if (response.status === 204) {
        return null;
    }

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || "The API request failed.");
    }
    return result.data;
};

export const getModels = () => request("/models");
export const getCategories = () => request("/categories");
export const createEntry = (data) => request("/models", { method: "POST", body: data });
