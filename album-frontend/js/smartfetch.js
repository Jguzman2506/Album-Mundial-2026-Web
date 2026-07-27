/**
 * Clase principal SmartFetch adaptada a Vanilla JS para el navegador.
 */
class SmartFetch {
  constructor(defaultOptions = {}) {
    this.baseUrl = 'http://localhost:3000'; 
    this.apiKey = 'WC2026_GRP7_0DD97EFC96526C19'; 

    this.defaultOptions = {
      retries: 1, 
      timeout: 5000, 
      ...defaultOptions,
    };
  }

  async request(url, options = {}) {
    const completeUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
    const config = { ...this.defaultOptions, ...options };
    
    config.headers = {
      'Authorization': `Bearer ${this.apiKey}`,
      'x-api-key': this.apiKey, 
      ...config.headers
    };

    const maxRetries = config.retries ?? 1;
    let attempts = 0;

    while (attempts <= maxRetries) {
      attempts++;
      const controller = new AbortController();
      config.signal = controller.signal;
      let timeoutId;

      if (config.timeout) {
        timeoutId = setTimeout(() => {
          controller.abort();
        }, config.timeout);
      }

      try {
        const response = await fetch(completeUrl, config);
        if (timeoutId) clearTimeout(timeoutId);

        if (!response.ok) {
          if (response.status >= 500 && response.status < 600) {
            throw new Error(`Error HTTP del servidor: ${response.status}`);
          }
          throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }

        return await response.json();

      } catch (error) {
        if (timeoutId) clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
          throw new Error(`Timeout: La petición tardó más de ${config.timeout}ms y fue cancelada.`);
        }

        if (attempts > maxRetries) {
          throw new Error(`Petición fallida tras ${attempts - 1} reintentos. Último error: ${error.message}`);
        }
        
        console.warn(`Intento ${attempts} fallido. Reintentando petición a ${completeUrl}...`);
      }
    }

    throw new Error("Error desconocido durante la petición fetch.");
  }

  async get(url, options) {
    return this.request(url, { ...options, method: 'GET' });
  }

  async post(url, body, options) {
    return this.request(url, {
      ...options,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...options?.headers },
      body: JSON.stringify(body),
    });
  }

  async put(url, body, options) {
    return this.request(url, {
      ...options,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...options?.headers },
      body: JSON.stringify(body),
    });
  }

  async patch(url, body, options) {
    return this.request(url, {
      ...options,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...options?.headers },
      body: JSON.stringify(body),
    });
  }

  async delete(url, options) {
    return this.request(url, { ...options, method: 'DELETE' });
  }
}

// Instancia global
const api = new SmartFetch();