# Secfolio CV

Aplicacion web responsiva tipo CV interactivo con portafolio integrado para un especialista en ciberseguridad.

## Ejecutar localmente

```bash
npm start
```

Luego abre:

```text
http://localhost:3000
```

## Publicar en Railway

1. Sube este proyecto a GitHub.
2. Crea un nuevo proyecto en Railway desde el repositorio.
3. Railway detectara `package.json` y ejecutara `npm start`.
4. La app usa `process.env.PORT`, asi que no requiere configuracion extra.

## Estructura

- `public/index.html`: pantalla principal.
- `public/portfolio.html`: evidencias visuales y proyectos.
- `public/editor.html`: editor del CV con guardado local.
- `public/dashboard.html`: metricas y graficas.
- `public/news.html`: feed simulado de noticias de ciberseguridad.
- `public/assets/css/app.css`: estilos globales.
- `public/assets/js/app.js`: comportamiento interactivo.
- `public/assets/data/profile.json`: datos base del CV.
