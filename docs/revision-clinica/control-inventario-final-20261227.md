# Control del inventario final de rutas — 27/12/2026

Rama desarrollo-clinico. No es una revisión clínica ni una aprobación.

## Defectos reproducidos

- El mapa de pendientes por especialidad se construía antes de las ampliaciones 4.0 y 4.1: 91 entradas en ese momento, 94 al terminar el catálogo. Las tres actualizaciones anteriores al lote 4.0 no incorporaban por sí mismas los cambios posteriores. Pielonefritis, Hipercalemia e Hipocalemia podían faltar del mapa aunque existieran en la matriz final.
- Dolor torácico (Urgencias / Cardiovascular) se contabilizaba como borrador cardiovascular específico porque apuntaba al borrador de Síndrome coronario agudo. La ficha final ya distingue ese vínculo de un diagnóstico específico; ahora también lo hace el inventario.
- Las actualizaciones previas buscaban una fila a partir del texto visible del botón. La identidad debe conservar la tupla área, grupo y tema, no únicamente el título.

## Corrección

Se construye el mapa al final de las mutaciones del catálogo, con filas, grupos, etiqueta, recuento y destino consistentes. La clasificación conserva las fichas específicas, reconoce un borrador cardiovascular solo cuando coincide el título y diferencia una estructura vinculada. Títulos compartidos permanecen sin asignación clínica al ámbito. Las etiquetas no indican completitud ni validez; el aviso de cero aprobaciones se conserva. Los bloques clínicos originales, dosis y fuentes no se modifican.

## Verificación

- Control negativo con index.html anterior: 91 entradas en construcción frente a 94 definitivas y vínculo de dolor torácico mal clasificado.
- node tests/inventory-final.cjs: 94 identidades y 94 botones/destinos comprobados, tres títulos añadidos presentes, tres Dengue no asignados y reconstrucción sin duplicados. En el contexto simulado: 55 con ficha o borrador, 7 vinculadas y 32 sin contenido específico; 0 aprobadas. La presencia de material histórico parcial no constituye algoritmo terminado.
- Diez suites Node pasaron, incluyendo catálogo, alcance, matriz, índice de medicamentos, referencias offline y controles de simulación.
- Prueba Playwright ampliada para contrastar tabla de especialidades y matriz de exportación; no ejecutada sin binario de navegador. No se verificó en iPad ni en dispositivo real. Sintaxis de scripts comprobada; caché 71-inventario-rutas.
- No se publicó ni se modificó main; 0 de 94 rutas cerradas clínicamente en esta rama. Pendiente elaborar/contrastar contenido completo y validarlo con el médico.
