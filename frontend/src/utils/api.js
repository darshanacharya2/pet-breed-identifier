/**
 * Sends a pet image to the backend for breed identification.
 * @param {File} file
 * @returns {Promise<Object>}
 */
export async function analyzeImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch("/api/analyze", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to identify breed.");
  }

  return data;
}
