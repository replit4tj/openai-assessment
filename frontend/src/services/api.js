const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

/**
 * Helper function to make API requests
 */
async function fetchAPI(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  // Add access token if configured
  if (ACCESS_TOKEN) {
    headers['X-Access-Token'] = ACCESS_TOKEN;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: 'Request failed',
      message: response.statusText
    }));
    throw new Error(error.message || 'Request failed');
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

/**
 * Create a new chat entry
 * @param {string} prompt - User prompt
 * @returns {Promise<object>} Created entry
 */
export async function createEntry(prompt) {
  return fetchAPI('/api/entries', {
    method: 'POST',
    body: JSON.stringify({ prompt })
  });
}

/**
 * Get all chat entries
 * @returns {Promise<Array>} List of entries
 */
export async function getEntries() {
  return fetchAPI('/api/entries');
}

/**
 * Delete an entry
 * @param {string} id - Entry ID
 * @returns {Promise<void>}
 */
export async function deleteEntry(id) {
  return fetchAPI(`/api/entries/${id}`, {
    method: 'DELETE'
  });
}

/**
 * Delete all entries
 * @returns {Promise<object>} Result with count
 */
export async function deleteAllEntries() {
  return fetchAPI('/api/entries', {
    method: 'DELETE'
  });
}

/**
 * Check API health
 * @returns {Promise<object>} Health status
 */
export async function checkHealth() {
  return fetchAPI('/api/health');
}
