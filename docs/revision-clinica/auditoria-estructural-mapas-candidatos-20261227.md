# Auditoría estructural de mapas candidatos — lote 27/12/2026, 21:15 Colombia

Base d83cc81c6ba832fc44f0cf1ff93e0101702d5b03; HTML 20f0fa216eacd877463931d62d762bc5723aef22. Lote privado, no aprobado. No modifica tratamientos, interfaz, simulador, dosis, referencias clínicas, vademécum operativo ni estados de aprobación. Es una comprobación de diseño documental, no una prueba funcional del mapa en pacientes o navegador.

## Resultados reproducibles

Método: tomar únicamente la matriz con encabezado inequívoco y la columna de salida; comprobar IDs únicos, columnas no vacías, entrada definida, referencias existentes y alcance desde la entrada. Los rangos abreviados se expanden como referencias posibles (no son decisiones ejecutables ni implican que todos los pasos se recorran). Para HIC, analizar el subconjunto de Mermaid presente, exigir nodos etiquetados y aristas con ambos extremos declarados. Texto sin ID puede representar salida externa, remisión, recepción, continuidad o final; no se conjeturó una arista ni se comprobó destino externo. La prueba distingue un nodo transversal explícitamente declarado de un huérfano sin explicar.

| Borrador | Nodos | Alcance mecánico | Decisión |
|---|---:|---:|---|
| Crisis asmática | 20 | 19/20 | MAP01: AS20 es lista compartida propuesta, no arista clínica faltante inferida; contrato documental añadido. Validación de presentación y flujo real pendiente. |
| Exacerbación de EPOC | 22 | 22/22 | Sin huérfanos explícitos; no se valida semántica de rangos, navegación ni salida EO04 a otra ruta. |
| CAD/EHH | 22 | 22/22 | Dos identidades existentes; no duplicar ni sustituir una por otra. |
| Sangrado digestivo alto | 20 | 20/20 | Alcance mecánico; no implica que todas las decisiones variceales/no variceales sean correctas. Conserva identidades existentes. |
| Sepsis y choque séptico | 24 | 24/24 | Ciclos de reevaluación son posibles; el método no asegura salida de todos los estados ni pertinencia. |
| Hemorragia intracerebral | 17 | 17/17 | Diagrama de subrama del Déficit neurológico agudo; no nueva identidad. Salidas H e I son externas al mapa. |

Total: 125 nodos documentales, cinco tablas y un Mermaid, 124 alcanzables según referencias y un elemento transversal documentado. Los seis borradores no equivalen a seis rutas cerradas: hay identidades compartidas y subramas. Los tres documentos adicionales ACV isquémico, Hipercalemia e Insuficiencia cardíaca aguda contienen secuencias numeradas o narrativa, no una matriz estructurada de enlaces comparable; **no auditados por esta prueba**. Antes de renderizarlos, explicitar identificadores, entrada, condiciones de salida, rutas externas, tareas paralelas, reevaluación, terminales y listas de entrega; no inventar esos vínculos a partir de una numeración.

## MAP01 — lista transversal de remisión en asma

Hallazgo reproducido en la versión base: AS20 no aparece como destino de ninguna fila; AS04, AS08, AS11, AS15 y AS16 ya describen traslado/recepción o remisión condicionada. El borrador conserva dichos textos, incluye contrato de diseño para mostrar la lista solo cuando ya se haya activado remisión y mantenerla durante espera y transporte, no como requisito de salida o retardo. AS17–AS19 no activan la lista por sí solos. El lector no debe interpretar este contrato como criterio nuevo de remisión. Estado: propuesta documental; pendiente validación de Emiro y prueba de interfaz posterior. En integración futura, comprobar visualización tras activación, persistencia sobre reevaluación, acceso con recursos insuficientes, recepción documentada y que alta/seguimiento sin remisión no la active; no inferir que una referencia electiva en AS19 sea traslado urgente.

## Ejecución y límites

- `node tests/candidate-map-audit.cjs`: cinco tablas, un Mermaid; siete mutaciones sintéticas rechazadas (destino inexistente, ID duplicado, rango invertido, nuevo huérfano, ausencia del contrato, arista automática desde alta, destino Mermaid sin declaración).
- Regresión con el HTML real fijado: `node tests/crisis-asmatica-audit.cjs` 27 combinaciones, 7 cálculos; `node tests/epoc-exacerbacion-audit.cjs` 27 combinaciones, 6 cálculos y 3 fronteras; `node tests/stroke-imaging-gate.cjs` 4.103 casos. Ninguna de estas pruebas verifica una transición clínica del mapa candidato ni su renderizado.
- Se ejecutaron con Node, sin datos de pacientes, sin publicar, sin modificar HTML ni SW. No se ha efectuado revisión visual en HP/iPad ni prueba de administración clínica. No contar el resultado como aumento de CUM, cierre o aprobación: 94 identidades existentes, 0/94 cerradas.

Siguiente: conservar auditoría al estructurar cada nuevo mapa; formalizar las tres secuencias narrativas cuando corresponda su lote y continuar conciliación de presentación/indicaciones farmacológicas. La integración deberá emplear identidad exacta de ruta, no solo título. Se requiere validación médica explícita de cada versión antes de activar cambios asistenciales.
