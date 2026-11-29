# Evidencia 09 · Miguel Barajas

Laboratorio independiente reconstruido a partir del informe adjunto porque el ZIP mencionado no estaba incluido. No pertenece a ConstruIA.

Regla: de 0 a 2 días inclusive, urgente; desde 3 días, normal. Solo admite enteros no negativos.

## Ejecución

Node.js 24 o posterior y npm. Ejecutar `npm ci --ignore-scripts`, `npm run format:check`, `npm run lint`, `npm run typecheck` y `npm test`. `npm run test:fail` termina deliberadamente en error; el experimento permanece fuera de la suite normal.

## Política de cambios

Usar una rama `feat/descripcion` o `fix/descripcion`, commits pequeños con prefijos `feat:`, `fix:` o `test:`, y un pull request por cambio. Otra persona debe revisar límites, validación y trazabilidad antes de integrar. Conservar comentarios y respuesta a cada hallazgo.

## GitHub pendiente

Subir el contenido de esta carpeta a la raíz de un repositorio, incluida `.github`. Abrir una rama y un PR. Para obtener un fallo remoto real, cambiar temporalmente en `test/prioridad.test.mjs` la expectativa de 3 días de normal a urgente, confirmar y subir. Conservar la ejecución roja, restaurar la expectativa correcta y subir la corrección; conservar la ejecución verde. Solicitar revisión real y guardar enlaces. Activar como comprobación obligatoria `controles` en la protección de la rama si está disponible en el repositorio.

Los registros locales no sustituyen esas evidencias remotas. Ningún PR o revisor se ha inventado.

## Fuentes

- Guía de aprendizaje adjunta, evidencia 9, páginas 17 a 19.
- Informe de referencia de la evidencia 9 recibido en el ZIP.
- GitHub: https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs
- Node.js: https://nodejs.org/api/test.html
