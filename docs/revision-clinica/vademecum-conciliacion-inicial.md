# Conciliación inicial del vademécum y noradrenalina

Fecha de consulta: 26/12/2026 (Colombia). Base e8b3ddebaef9499a7ad360f04dbee695c317d315. Borrador documental; no usar como guía de atención.

## Inventario reproducible

Se reconstruyeron desde `index.html` las estructuras de catálogo y medicamentos: 94 entradas únicas por área/grupo/tema, 85 títulos distintos y 29 fármacos preliminares. La matriz `vademecum-inventario-rutas.json` relaciona las 94 filas con menciones literales del índice en tratamiento de clinicalNotes, ampliaciones additions45 y secciones de cvDrafts cuando el título coincide. Incluye las asignaciones posteriores y parches de clinicalNotes. No equivale a una lista exhaustiva de tratamientos: hay 25 entradas con menciones de los 29 y 69 sin ellas; 13 incluyen ejemplos de otros candidatos (ácido acetilsalicílico, lidocaína, adenosina, ácido tranexámico o nitrofurantoína). Todavía faltan revisar otras estructuras y todos los esquemas clínicos, incluso rutas sin coincidencia. No contar 94 revisiones clínicas.

El título Sepsis tiene mención de noradrenalina, no adrenalina; Sepsis y choque está vinculada al mismo código pero no se le atribuye una mención literal por el solo vínculo. Las tres entradas Dengue se conservan independientes. No se cambia el índice ni la interfaz.

## Norepinefrina 4 mg/4 mL: productos colombianos documentados

Los [datos CUM oficiales](https://www.datos.gov.co/en/Salud-y-Protecci-n-Social/C-DIGO-NICO-DE-MEDICAMENTOS-VIGENTES/i7cb-raxc) (última actualización de filas 16/12/2026) se consultaron por los tres expedientes de [acta INVIMA 08/2026, p. 38](https://www.invima.gov.co/biblioteca/download/145673#page=38). Se recuperaron 18 filas; 14 códigos de presentación únicos, 12 activos y 2 inactivos. Los tres registros constan vigentes en ese corte. El detalle está en `vademecum-productos-noradrenalina.json`.

| Expediente | Registro | Titular/producto | Códigos activos |
|---|---|---|---|
| 19940783 | 2014M-0003455-R1 | ADS PHARMA, ADS-NOLTRON | 1 (descripción caja x 5, cantidad CUM 1; aclarar discrepancia) |
| 20056358 | 2023M-0014411-R2 | Ryan, norepinefrina | 1–10 (5, 10, 25, 50, 100 ampollas, variantes de envase/etiqueta) |
| 20273430 | 2026M-0022625 | Pisa, PRIDAM | 1 (caja x 10) |

Para esta presentación el acta expresa equivalencia de 7,975 mg de sal por ampolla con 4 mg de base en 4 mL (1 mg de base/mL). Los campos CUM mantienen por separado descripción comercial, cantidad y estado; no calcular dosis a partir de la masa de sal ni confundir caja/ampolla.

**Diferencia importante entre disponibilidad y estatus regulatorio:** el [listado de abastecimiento de noviembre 2026](https://www.invima.gov.co/biblioteca/download/146334) contiene el registro 260, C01CA03, en no desabastecidos con revisión y cierre del 30/09/2026. Por otra parte el [listado MVND del 12/11/2026, p.15, entrada 258](https://www.invima.gov.co/biblioteca/download/146189#page=15) mantiene la presentación 4 mg/4 mL tras la recomendación de inclusión temporal de agosto. Distintos instrumentos, no concluir que no existe en Colombia ni que hay stock actual. No se confirma disponibilidad de ninguna IPS.

**Inserto sin verificar:** existe el [concepto de unificación INVIMA 12/2025, §3.1.13.4](https://www.invima.gov.co/biblioteca/download/144156#page=112) aplicable a esa presentación; el cierre de p.119 recomienda ajustar el inserto y la información para prescribir. La concesión PRIDAM figura en [registro febrero 2026](https://webservice.invima.gov.co/registros/202602.htm), documento 2026008979, pero su enlace PDF respondió HTTP 404 en consulta directa. Se buscaron fuentes oficiales de los tres productos; no se recuperó versión final del inserto colombiano. No sustituirlo por una monografía genérica ni marcar este pendiente como exclusivo de IPS. El esquema de sepsis continúa en su expediente previo, sujeto a cotejo y validación; no se cambia tratamiento.

## Comprobaciones

Reconstrucción en memoria de declaraciones y mutaciones fuente. Prueba de 94 tuplas y 85 títulos únicos, 29 identificadores del índice, tres Dengue separados, ausencia de falsa coincidencia adrenalina/noradrenalina, integridad de referencias y los 18 registros CUM reconciliados a 14 códigos distintos (12 activos). Para duplicados concordaron estado, número, principio, producto, descripción y cantidad. Comprobación aritmética 4 mg/4 mL = 1 mg/mL de base, no prescripción. Sin pruebas de navegador ni iPad pues no se modificó software. Tres productos con identidad/estado y presentaciones documentados en este lote, cero insertos finales nuevos, cero esquemas nuevos aprobados. Continuar cotejo por registro y presentación, priorizar alto riesgo, resolver faltantes documentales antes de entrega a Emiro. Sin publicación.
