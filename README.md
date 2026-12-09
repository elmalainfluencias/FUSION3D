# FUSION3D

Sitio web responsive para una marca de diseño, impresión 3D y fabricación a medida. Construido con React + Vite.

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Generar versión de producción

```bash
npm run build
npm run preview
```

Vite genera el sitio listo para publicar en `dist/`.

## Publicar en GitHub y Vercel

1. Creá un repositorio nuevo en GitHub llamado `fusion3d`.
2. Subí todos los archivos de esta carpeta (no subas `node_modules` ni `dist`).
3. En Vercel, elegí **Add New → Project** e importá el repositorio.
4. En **Root Directory** seleccioná `./` (la carpeta donde están `package.json` e `index.html`). Vercel detecta Vite automáticamente. Usá `npm run build` como comando de build y `dist` como directorio de salida.
5. Verificá que el repositorio tenga esta estructura en la raíz: `index.html`, `package.json`, `src/main.jsx`, `src/styles.css` y `public/logo-fusion3d.png`. No subas solamente los archivos sueltos de `src`.
5. Presioná **Deploy**.

También podés desplegar desde la terminal:

```bash
npm i -g vercel
vercel
```

## Personalización antes de publicar

- **WhatsApp:** en `src/main.jsx`, reemplazá `5491100000000` por el número real con código de país, sin `+`, espacios ni guiones.
- **Correo:** reemplazá `hola@fusion3d.com.ar` por el correo real de atención.
- **Catálogo:** editá el arreglo `products` en `src/main.jsx`. Los productos y precios incluidos son ejemplos editables, no una lista comercial confirmada.
- **Imágenes:** las imágenes de muestra usan URLs de Unsplash. Podés reemplazarlas por fotografías propias para darle identidad a la marca.
- **Redes:** actualizá el enlace de Instagram en el pie de contacto.

## Identidad visual

El logo oficial está guardado en `public/logo-fusion3d.png` y se utiliza en el encabezado y el pie de página. Para reemplazarlo, conservá ese nombre de archivo o actualizá las rutas en `src/main.jsx`.

## Funcionalidades

- Navegación responsive con menú móvil.
- Secciones de servicios, empresa, tienda, proceso y contacto.
- Filtros de catálogo por categoría.
- Carrito de compras en el navegador con cantidades y subtotal.
- Consulta de pedido por WhatsApp.
- Formulario que prepara un correo mediante `mailto:`.

> El carrito es de demostración: no procesa pagos ni registra pedidos en una base de datos. Para vender con cobro online y gestión real de pedidos habrá que integrar una plataforma de pagos/checkout y un backend o servicio de ecommerce.
