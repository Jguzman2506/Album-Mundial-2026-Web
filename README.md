# Album-Mundial-2026-Web

¡Bienvenido al cliente web oficial para el Álbum de Barajitas del Mundial 2026! Esta aplicación interactiva te permite gestionar tu colección, abrir sobres en tiempo real y realizar intercambios inteligentes de tus cromos repetidos.

---

## Características Clave

* **Vista Dinámica del Álbum:** Visualiza de forma interactiva los grupos del mundial y los slots de cada selección. Las barajitas que ya posees se marcan automáticamente en verde.
* **Buscador Avanzado:** Filtra rápidamente tus cromos por código de barras (`MEX-1`, `ARG-10`, etc.) o por el nombre de la selección.
* **Apertura Automatizada de Sobres:** Abre tus sobres disponibles; el sistema procesa el contenido y autopega de forma segura los cromos nuevos directamente en tu álbum.
* **Mercado de Intercambios Globales:** Conexión en tiempo real para visualizar ofertas pendientes de otros grupos, proponer intercambios de barajitas repetidas y aceptar tratos al instante.

---

## Tecnologías Utilizadas

* **HTML5 & CSS3:** Estructura semántica moderna y estilos adaptados para una interfaz fluida.
* **JavaScript :** Lógica del cliente orientada a eventos para el manejo del DOM.
* **Socket.io:** Conexión síncrona en tiempo real para mantener el mercado actualizado de forma instantánea.
* **REST API:** Integración completa de servicios externos utilizando autenticación segura mediante `x-api-key`.

---

## Estructura del Proyecto

El código fuente del frontend se encuentra completamente organizado dentro del directorio principal:

* **`album-frontend/`**
  * `index.html` - Punto de entrada y maquetación de la interfaz de usuario.
  * `css/` - Hojas de estilo y diseño del layout visual.
  * `js/` - Módulos de Javascript (`app.js`, `smartfetch.js`) con las conexiones a las API y control de eventos.

---

## Configuración e Instalación Local

Si deseas clonar y ejecutar este entorno web de manera local, sigue estos sencillos pasos:

1. **Clona este repositorio:**
   ```bash
   git clone [https://github.com/Jguzman2506/Album-Mundial-2026-Web.git](https://github.com/Jguzman2506/Album-Mundial-2026-Web.git)
