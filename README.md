# Devlog — Bloompath

Pequeño devlog estático de un juego programado en Picotron inspirado en Bokujō Monogatari (Harvest Moon) para GBA.

## Estructura

- `index.html` — SPA sencilla que lista posts y muestra contenido
- `assets/css/style.css` — tema inspirado en GBA
- `js/app.js` — carga `posts/posts.json` y renderiza `.md` con `markdown-it` desde CDN
- `posts/` — aquí van los archivos Markdown y `posts.json` con metadata

## Añadir un post

1. Crear `posts/YYYY-MM-DD-slug.md` con contenido Markdown.
2. Añadir un objeto a `posts/posts.json` con `slug`, `title`, `date` y `excerpt`.

Ejemplo de entrada en `posts/posts.json`:

```json
{
  "slug": "2025-12-19-mi-post",
  "title": "Mi post",
  "date": "2025-12-19",
  "excerpt": "Breve descripción."
}
```
