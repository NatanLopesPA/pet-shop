const shippingServiceUrl = (process.env.SHIPPING_SERVICE_URL || 'http://localhost:8000').replace(/\/$/, '');

class ShippingIntegrationService {
  async quote({ postalCode, weightKg }) {
    let response;
    try {
      response = await fetch(`${shippingServiceUrl}/api/shipping/quote`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ postal_code: postalCode, weight_kg: weightKg }),
        signal: AbortSignal.timeout(5000)
      });
    } catch (_error) {
      const error = new Error('O serviço de frete não está disponível. Inicie o microserviço de frete e tente novamente.');
      error.status = 503;
      throw error;
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.detail || 'Não foi possível calcular o frete.');
      error.status = response.status;
      throw error;
    }
    return data;
  }
}

module.exports = ShippingIntegrationService;
