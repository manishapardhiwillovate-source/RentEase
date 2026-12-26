const API_URL = import.meta.env.VITE_API_URL;

// Get all properties
export async function getProperties() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Properties load nahi hui.");
  }

  return response.json();
}

// Get property by ID
export async function getPropertyById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Property nahi mili.");
  }

  return response.json();
}

// Add property
export async function addProperty(property) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(property),
  });

  if (!response.ok) {
    throw new Error("Property add nahi hui.");
  }

  return response.json();
}

// Delete property
export async function deleteProperty(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Property delete nahi hui.");
  }

  return true;
}