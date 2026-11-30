# Portafolio personal — Jorge Eduardo Cuellar Velásquez

Aplicación **React + Vite + Tailwind CSS v4**, lista para compilar y publicar en internet.

## Requisitos

- Node.js 20+ (probado con Node 24)
- npm

## Comandos

```bash
npm install       # instalar dependencias (una sola vez)
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # genera la versión de producción en dist/
npm run preview   # vista previa de dist/ (http://localhost:4173)
```

## Estructura

```
src/
  App.jsx                 Animación de entrada, botón "volver arriba" y ensamblaje
  data.js                 Todo el contenido del CV (textos, experiencia, proyectos...)
  index.css               Tailwind + tema (colores) y animaciones personalizadas
  main.jsx                Punto de entrada de React
  components/
    Header.jsx            Menú responsive con sección activa
    Hero.jsx              Presentación y tarjeta de perfil
    Stats.jsx             Contadores animados
    About.jsx             Perfil profesional
    Skills.jsx            Habilidades por categorías
    Experience.jsx        Línea de tiempo con pestañas (laboral / docencia / sistemas)
    Projects.jsx          Proyectos destacados + GitHub
    Education.jsx         Estudios y formación continua
    Contact.jsx           Formulario que abre WhatsApp con el mensaje listo
    Footer.jsx            Pie de página
    SectionHeading.jsx    Encabezado reutilizable de sección
    Icon.jsx              Iconos SVG inline
public/
  cv.html                 CV imprimible (se copia tal cual a dist/)
  .nojekyll               Necesario para GitHub Pages
```

## Publicar en GitHub Pages

1. Crea el repositorio público **`jcuellarv1966.github.io`**.
2. Sube el proyecto **sin** `node_modules/` ni `dist/` (usa `.gitignore`).
3. El sitio se publica desde la rama `main`, carpeta `/dist`. Puedes hacerlo con GitHub Actions (recomendado) o compilando y subiendo `dist/` a una rama `gh-pages`.
4. Configuración ya preparada en `vite.config.js`: `base: './'` para que funcione también en URLs con subruta (`usuario.github.io/repo`).

Ejemplo de workflow (`.github/workflows/deploy.yml`):

```yaml
name: Deploy
on: { push: { branches: [main] } }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

También puedes desplegar `dist/` arrastrándolo a Netlify, Vercel o Cloudflare Pages.

## Notas

- **Privacidad:** se omitieron el DNI y la dirección exacta del CV original porque el sitio es público. Tampoco se sube el PDF original.
- **Correo:** el CV no incluye uno; el formulario envía el mensaje directamente a tu WhatsApp. Cambia el número en `src/data.js` (`profile.whatsapp`).
- **GitHub:** la cuenta `jcuellarv1966` aún no tiene repositorios públicos; la sección Proyectos usa los sistemas del CV y enlaza al perfil.
- **Foto:** se usa tu avatar público de GitHub (`profile.avatar` en `src/data.js`).
- **Colores y textos:** colores en `@theme` de `src/index.css`; contenidos en `src/data.js`.
# personal-portfolio
