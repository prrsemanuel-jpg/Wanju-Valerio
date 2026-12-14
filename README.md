# Plantilla de Catálogo Web — Wanju Valerio

Plantilla web responsiva tipo catálogo lista para abrir en cualquier navegador sin necesidad de instalar dependencias ni servidores.

## Estructura del proyecto

- `index.html` — Estructura principal (header tipo banner, barra de categorías, cuadrícula de productos, modal de tarjeta completa, carrito lateral y footer).
- `css/styles.css` — Estilos visuales, tipografía, paleta de colores y diseño adaptable a celular/tablet/escritorio.
- `js/products.js` — **Archivo principal de configuración**: nombre de la página, WhatsApp, redes sociales, categorías y lista de productos.
- `js/app.js` — Lógica interactiva (filtros, búsqueda, selección de color, tarjeta expandida con descripción, carrito y envío de pedido por WhatsApp).
- `assets/images/` — Logo (`logo.svg`), imagen del banner (`banner-hero.jpg`) e imágenes de los productos.

## Cómo usarla

Haz doble clic sobre `index.html` para abrir la plantilla directamente en tu navegador.

## Cómo personalizarla

1. **Cambiar el logo (arriba a la izquierda del banner):**
   Reemplaza `assets/images/logo.svg` por tu propio archivo de logo o cambia la ruta `src="..."` en `index.html` (en el header y en el footer).
2. **Cambiar el fondo del banner:**
   Reemplaza `assets/images/banner-hero.jpg` por tu propia imagen horizontal.
3. **Cambiar nombre de la página, WhatsApp y redes sociales:**
   Abre `js/products.js` y edita el bloque `STORE_CONFIG`:
   - `name`: Nombre visible en la parte superior derecha del banner y en el footer.
   - `whatsappNumber`: Tu número con código de país (sin `+` ni espacios, por ejemplo `5215512345678`).
   - `social`: Enlaces de Instagram, Facebook, TikTok y YouTube.
4. **Agregar o editar productos y categorías:**
   En `js/products.js`, edita los arreglos `CATEGORIES` y `PRODUCTS`. Cada producto incluye imagen, título, lista de colores (`name` y `hex`), precio, descripción completa y ficha de especificaciones.
5. **Cambiar la paleta de colores:**
   Edita las variables al inicio de `css/styles.css` dentro de `:root`.
