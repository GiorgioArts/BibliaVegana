# 🌿 La Biblia de la Cocina Vegana — PWA

App web progresiva (PWA) de las 185 recetas del libro *La Biblia de la Cocina Vegana* de Gloria Carrión.

## ✨ Características mejoradas

- **📱 PWA completa** — instalable en móvil y escritorio, funciona 100% offline
- **🌙 Dark mode** — sigue las preferencias del sistema + toggle manual
- **🔍 Búsqueda inteligente** — busca por nombre de receta e ingredientes, con normalización de acentos
- **🏷️ Filtros por categoría** — chips horizontales para filtrar por tipo de receta
- **❤️ Favoritos** — guarda tus recetas favoritas (persistidas en localStorage)
- **📂 Categorías colapsables** — abre/cierra secciones del índice
- **🔗 Compartir receta** — botón nativo de compartir o copia el enlace
- **♿ Accesibilidad** — skip link, roles ARIA, aria-labels, foco visible
- **🖨️ Print styles** — imprime una receta limpia sin UI
- **📡 Offline banner** — indica cuando no hay conexión
- **⬇️ Instalar banner** — prompt de instalación integrado en la cabecera

## 🚀 Subir a GitHub Pages

### Opción 1: GitHub Actions (recomendado)

1. Crea un repo nuevo en GitHub (público)
2. Sube todos los archivos:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Biblia Vegana PWA"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/biblia-vegana.git
   git push -u origin main
   ```
3. En GitHub → Settings → Pages → Source: **GitHub Actions**
4. El workflow se ejecuta automáticamente y la app estará en:
   `https://TU_USUARIO.github.io/biblia-vegana/`

### Opción 2: GitHub Pages rama `gh-pages`

En Settings → Pages → Source: selecciona rama `main`, carpeta `/` (root).

## 📁 Estructura de archivos

```
biblia-vegana-pwa/
├── index.html          # App principal (todo inline, ~15MB con imágenes)
├── sw.js               # Service Worker (cache-first, offline)
├── manifest.json       # Web App Manifest (nombre, iconos, colores)
├── icons/
│   ├── icon-192.png    # Icono para Android / Chrome
│   ├── icon-512.png    # Icono splash screen
│   └── icon-192.svg    # Fuente SVG (opcional)
└── .github/
    └── workflows/
        └── deploy.yml  # GitHub Actions para Pages
```

## 🔧 Desarrollo local

Necesitas un servidor HTTP (los Service Workers no funcionan con `file://`):

```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .

# VS Code
# Instala la extensión "Live Server"
```

Abre `http://localhost:8080` en el navegador.

## 📝 Auditoría UX/UI aplicada

| Área | Original | Mejorado |
|------|----------|----------|
| Dark mode | ❌ | ✅ `prefers-color-scheme` + toggle |
| Accesibilidad | Básica | ✅ ARIA roles, skip link, focus visible |
| Búsqueda | Solo nombre | ✅ Nombre + ingredientes |
| Filtros | ❌ | ✅ Chips por categoría |
| Favoritos | ❌ | ✅ Con persistencia localStorage |
| Compartir | ❌ | ✅ Web Share API + clipboard |
| Print CSS | ❌ | ✅ Estilos de impresión |
| PWA | ❌ | ✅ SW + Manifest + install prompt |
| Offline | ❌ | ✅ Cache-first, banner offline |
| Categorías | Siempre abiertas | ✅ Colapsables |
| Cards | Sin borde/sombra clara | ✅ Card elevadas con dark mode |
| Contador resultados | ❌ | ✅ Muestra "X recetas" al filtrar |

## ⚖️ Licencia

Contenido protegido por derechos de autor de Gloria Carrión Moñiz / Ediciones Oberon 2023.  
Uso personal únicamente. No redistribuir públicamente.
