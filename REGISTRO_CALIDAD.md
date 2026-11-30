# Registro de calidad GARMR

Se verificó la versión de la evidencia 9 recibida en Google Drive.

Regla pedagógica: baja antes de 4, media desde 4, alta desde 7 y crítica desde 9. Se admite de 0 a 10. Esta clasificación no es CVSS.

- Fallo deliberado: se cambió >= 7 por > 7. La prueba de frontera detectó la regresión: https://github.com/m-barajas17/trimestre4-evidencia09-calidad-ci/actions/runs/46331607602
- Corrección: se restauró >= 7 y aprobaron seis pruebas: https://github.com/m-barajas17/trimestre4-evidencia09-calidad-ci/actions/runs/46331749160
- Pull request: https://github.com/m-barajas17/trimestre4-evidencia09-calidad-ci/pull/2

El código funcional final conserva la regla original. Los dos commits del experimento muestran el fallo y su corrección. Este registro añade trazabilidad al cambio. No representa revisión ni aprobación de otra persona.
