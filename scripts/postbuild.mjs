import { copyFileSync } from 'node:fs'

// Copia el índice como 404 para que los hosts estáticos (p. ej. GitHub Pages)
// devuelvan la SPA también en rutas como /proyectos/mi-proyecto.
copyFileSync('dist/index.html', 'dist/404.html')
