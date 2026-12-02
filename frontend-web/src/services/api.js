const API_URL = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}/api${path}`, {
      ...options,
      headers: { 'content-type': 'application/json', ...options.headers },
    });
  } catch (_error) {
    throw new Error('Não foi possível conectar à API. Confira se o backend está iniciado.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || data.detail || 'Ocorreu um erro na solicitação.');
  return data;
}

export const api = {
  getProducts: () => request('/products'),
  quoteShipping: (payload) => request('/shipping/quote', { method: 'POST', body: JSON.stringify(payload) }),
  createOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
};
