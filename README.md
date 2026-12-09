# Restaurante El Palmaret

Sitio web oficial de **Restaurante El Palmaret** (Carpesa, Valencia) — Arrocería a leña, brasas, tapeo de autor y tercer tiempo deportivo.

## Estructura del proyecto

```text
Restaurante-Palmaret/
├── index.html               # Página principal (landing + Menús de Navidad + FAQ + SEO + Schema.org)
├── carta.html               # Carta digital QR mobile-first + Menús de Navidad + Schema Menu
├── admin.html               # Panel de gestión CMS (eventos, plato del día, carta PDF, banner)
├── 404.html                 # Página de error personalizada
├── aviso-legal.html         # Aviso legal
├── privacidad.html          # Política de privacidad (RGPD)
├── cookies.html             # Política de cookies
├── robots.txt               # Directivas para buscadores
├── sitemap.xml              # Mapa del sitio XML
├── assets/
│   ├── css/                 # Hojas de estilo activas (8 módulos)
│   │   ├── main.css
│   │   ├── carta-viewer.css
│   │   ├── carta-page.css
│   │   ├── cms-components.css
│   │   ├── footer.css
│   │   ├── reserva.css
│   │   ├── responsive.css
│   │   └── secciones-growth.css
│   ├── docs/
│   │   └── carta-el-palmaret.pdf
│   ├── js/                  # Scripts Vanilla ES6+
│   │   ├── scripts.js       # Navegación, galerías, Navidad, i18n (ES/EN/VA), cookies
│   │   └── cms-reader.js    # Lector dinámico del CMS (banner, pop-up, plato del día)
│   └── img/                 # Solo imágenes activas y favicons optimizados
├── scripts/                 # Utilidades de desarrollo y mantenimiento
└── backup/                  # Respaldos históricos y assets retirados (excluido del deploy)
```

## Desarrollo local

Ejecuta `scripts/Iniciar-Demo.bat` (o `python -m http.server 8080`) desde la raíz del proyecto:

- **Web:** `http://localhost:8080`
- **Panel CMS:** `http://localhost:8080/admin.html`
- **Modo Demo CMS:** `http://localhost:8080/?demo=cms`
