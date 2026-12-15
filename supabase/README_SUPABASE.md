# Base de datos en Supabase — Wanju Valerio

Tu catálogo funciona **100% local por el momento**, pero ya tiene toda la estructura lista para migrar a **Supabase** en pocos minutos cuando quieras sincronizar ventas, clientas, semáforos, dudas, reseñas e imágenes en la nube.

## Archivos creados

- `supabase/schema.sql` — Crea todas las tablas en PostgreSQL, índices, seguridad **Row Level Security (RLS)** y el bucket de imágenes `catalog-media`.
- `supabase/seed.sql` — Carga automáticamente tus **147 productos**, **9 secciones**, **33 lugares de entrega**, configuración de la tienda (`Wanju Valerio`, asesor `Emanuel`, `+52 276 122 2946`), reseñas iniciales y pregunta frecuente.
- `js/supabase-config.js` — Adaptador preparado para alternar entre `mode: "local"` (actual) y `mode: "supabase"` (futuro).

## Tablas incluidas en `schema.sql`

1. `store_settings` — Nombre, lema, asesor, WhatsApp, logo, portada, tipografía y color principal.
2. `categories` — Las 9 secciones (`Todo`, `Armables`, `Dulces`, `Squishy`, `Juguetes`, `Peluches`, `Tarjetas`, `Sorpresa`, `Kit de juguetes`).
3. `delivery_locations` — `República Mexicana`, `Libres` y tus 31 puntos en `Norte`, `Sur`, `Este` y `Oeste`.
4. `products` — Todos tus 147 productos con SKU, precio, stock, colores (`jsonb`), descripción e imagen.
5. `clients` — Cuentas de clientas con dirección de envío nacional (`jsonb`) y `client_description` (protegida con trigger para que solo tú puedas editarla).
6. `client_traffic_lights` — Tabla separada **100% privada para la administradora** con el semáforo (`green` / `yellow` / `red`).
7. `sales` — Historial de ventas, ingresos, desglose por sección y estado (`Pendiente`, `Pagado`, `Entregado`).
8. `reviews` — Calificaciones de 1 a 5 estrellas y recomendaciones.
9. `customer_questions` — Buzón de dudas de clientas y respuestas del asesor.
10. `exit_survey_votes` — Votos de la encuesta de salida (`amigos`, `familia`, `facebook`, `instagram`, `tiktok`) visibles solo para ti.

## Cómo activarlo en el futuro (4 pasos)

1. Crea un proyecto gratuito en https://supabase.com/dashboard.
2. Entra a **SQL Editor → New query**, pega el contenido de `supabase/schema.sql` y dale **Run**.
3. Abre otra consulta nueva, pega el contenido de `supabase/seed.sql` y dale **Run** (esto carga los 147 productos).
4. En **Project Settings → API**, copia tu **Project URL** y tu **Publishable Key** (nunca la `service_role` key), pégalas en `js/supabase-config.js` y cambia `mode: "local"` a `mode: "supabase"`.
5. Para tu usuario administrador en Supabase Auth, asigna en `raw_app_meta_data`: `{"role": "admin"}`.
