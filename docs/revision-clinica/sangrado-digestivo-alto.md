# Sangrado digestivo alto — expediente de revisión clínica inicial

**Borrador para revisión médica. No aprobado ni apto para atención asistencial.**

Fecha de comprobación documental: 25/12/2026 (Colombia). Base técnica revisada: 79f38a8c94c09746f41def9d68ddf646fd85bb7f, rama desarrollo-clinico. Sin datos de pacientes. No es una nueva guía ni un algoritmo listo para prescribir.

## Identificación en la aplicación

- Tema «Hemorragia digestiva» (Urgencias / Digestivo y urinario, código de borrador sda), vinculada a «Sangrado digestivo alto» (Urgencias / Protocolos adicionales). No duplicar ni confundir ambos nombres con rutas clínicas independientes.
- En index.html, el bloque #alarm, #gbs y #route permite simular riesgo, pero no contiene un tratamiento completo. El resultado advierte que no autoriza alta. protocolCatalog.sda enlaza GBS, vademécum y velocidad de infusión; no son por sí solos un protocolo validado.
- Alcance de revisión propuesto: adultos con sospecha de hemorragia digestiva alta, separar ulcerosa/no variceal de sospecha variceal. Definir exclusiones pediátricas, embarazo, comorbilidad importante, anticoagulación y limitaciones de baja complejidad antes de habilitar decisiones.

## Matriz de contraste para el revisor

Cada fila exige comprobación profesional. Los estados son hallazgos técnicos/documentales, no dictámenes definitivos. Completar en el Manual maestro o en copia de trabajo de la matriz CSV, sin registrar datos de pacientes.

| Punto | Hallazgo en la app | Contraste documental y alcance | Acción de revisión pendiente |
|---|---|---|---|
| 01 — valoración / alarma | #alarm pregunta si hay alarma y bloquea GBS tras alarma positiva. No contiene un ABCDE operativo. | ACG 2021, resumen y presentación del autor; ESGE 2026 §2.1 sitúa endoscopia tras reanimación. Baveno VII 6.1–6.3 distingue perfusión y protección de vía aérea. | Definir signos de gravedad, recursos, reevaluación y remisión desde el primer contacto; no esperar puntuación ni endoscopia para coordinar apoyo. |
| 02 — riesgo muy bajo | GBS ofrece puntuación educativa, sin autorización de alta. | ACG 2021, resumen: GBS 0–1 identifica grupo de riesgo muy bajo que puede ser candidato a manejo ambulatorio con seguimiento. | Confirmar puntuación completa, estabilidad, condiciones de seguimiento y acceso local. No convertir la cifra en alta automática. |
| 03 — escala GBS | Se corrigió el identificador bibliográfico erróneo y se rechazaron entradas numéricas ausentes o vacías. Fórmula intacta. | Blatchford 2000, PMID 11073021; se verificó la identidad del artículo, no su tabla original completa. | Revisar en fuente original redondeos de BUN en mg/dL, límites exactos, unidades distintas de urea, plausibilidad de resultados y definición de categorías antes de aprobar. |
| 04 — transfusión | No hay rama específica de transfusión en la ficha. | ACG 2021, resumen: umbral sugerido de Hb 7 g/dL en hospitalizados. Baveno VII 6.2 (A.1) plantea objetivo 7–8 g/dL en variceal, individualizando por evolución, cardiopatía y sangrado. | Distinguir umbral y objetivo; valorar hemorragia activa o inestabilidad, disponibilidad de hemocomponentes y protocolo local. No usar una cifra aislada para aplazar estabilización. |
| 05 — IBP antes de endoscopia | Vademécum de omeprazol remite a revisar indicación; no hay pauta validada. | ACG 2021 no adoptó una posición a favor o en contra, corroborado en presentación institucional del autor, diapositiva 32. ESGE 2026 §1.5 / principal 3 considera IBP IV de dosis alta sin retrasar endoscopia (condicional, certeza baja). | Usar la frase de revisión de abajo; separar casos de sospecha variceal y endoscopia demorada. No tratar el IBP como prerrequisito. Pendiente cotejo del erratum ACG y de presentación, dosis y administración locales. |
| 06 — momento de endoscopia en no variceal/ulcerosa | No hay temporizador o ruta completa específica. | ESGE 2026 §2.1: endoscopia temprana tras reanimación (≤24 h; fuerte/baja); no recomienda urgencia rutinaria salvo inestabilidad persistente después de reanimar (fuerte/moderada). ACG 2021, resumen, coincide en ventana de 24 h. | Establecer tiempo desde presentación, no desde llegada al centro receptor, y plan de referencia cuando no hay endoscopia. Revisar excepciones y comunicación con centro de mayor complejidad. |
| 07 — sospecha variceal | Octreótido y ceftriaxona se mencionan en el vademécum, sin esquema de la ruta. | Baveno VII 6.5 (A.1) respalda inicio precoz de vasoactivo, 2–5 días; 6.7 (A.1) profilaxis antibiótica desde admisión. 6.9 condiciona ceftriaxona al riesgo, resistencias y política local. 6.17 (B.1/D.1) prevé endoscopia ≤12 h tras reanimación, cuanto antes sea seguro si inestable. | Construir rama diferenciada: reconocer sospecha, preparación y alternativas disponibles, contraindicaciones, monitorización, criterio de traslado, ligadura/terapia especializada. No extrapolar automáticamente al sangrado ulceroso. |
| 08 — IBP después de hemostasia | No hay fase posendoscópica de la ficha. | ACG 2021, resumen: dosis alta durante tres días y después oral dos veces al día hasta completar las primeras dos semanas. ESGE 2026 §3.2 incluye hemostasia endoscópica y coágulo adherido no tratado endoscópicamente (fuerte/alta). Baveno VII 6.12 distingue suspensión posprocedimiento si no hay otra indicación. | Separar claramente fase, lesión, disponibilidad de bomba, pauta oral alternativa y transición; no aplicar régimen ulceroso a sangrado variceal por defecto. |
| 09 — resangrado y disposición | Sin secuencia de resangrado/remisión específica. | ACG 2021, resumen: nueva endoscopia ante resangrado ulceroso y embolización si fracasa terapia endoscópica. ESGE 2026 §3.3 detalla manejo de recurrencia. | Revisar opciones de intervención y cirugía según disponibilidad, criterios de hospitalización, reevaluación, prevención de nueva hemorragia y seguimiento. No programar alta en el prototipo. |

### Redacción para el punto 05, pendiente de firma clínica

Administrar un inhibidor de la bomba de protones (IBP), como omeprazol, no es un requisito para realizar la endoscopia; la guía ACG 2021 no recomendó ni a favor ni en contra de dar un IBP antes del procedimiento. ESGE 2026 sugiere considerarlo, sin demorar la endoscopia temprana. Esta redacción concuerda con la preferencia editorial ya expresada, no constituye aprobación de una pauta farmacológica.

## Fuentes y trazabilidad

| Fuente primaria / documento institucional | Verificación y límite |
|---|---|
| [Blatchford et al., Lancet 2000, PMID 11073021](https://pubmed.ncbi.nlm.nih.gov/11073021/) | DOI correcto: 10.1016/S0140-6736(00)02816-6. El anterior, 10.1016/S0140-6736(00)02838-5, pertenece a [otro artículo, PMID 11052578](https://pubmed.ncbi.nlm.nih.gov/11052578/). Se corrigió el enlace en desarrollo. Solo abstract e identidad, no tabla original. |
| [ACG 2021, PMID 33929377](https://pubmed.ncbi.nlm.nih.gov/33929377/) | Resumen original e identidad accesibles. Para IBP previo, [presentación ACG de Loren Laine, diapositiva 32, página 16](https://webfiles.gi.org/links/virtgrandround/Week40_ACGVGR_Laine_UGI_Bleeding.pdf#page=16) corrobora ausencia de recomendación; no reemplaza cotejo del texto completo y [erratum PMID 34732677](https://pubmed.ncbi.nlm.nih.gov/34732677/) cuyo contenido de página 2309 no se verificó. No concluir qué recomendación modifica. |
| [ESGE 2026, DOI 10.1055/a-2863-8314](https://www.esge.com/assets/downloads/pdfs/guidelines/2026_a-2863-8314.pdf) | Texto institucional, §§1.5, 2.1, 3.2 y 3.3, y aviso de corrección en p. 924. [Erratum PMID 42173116](https://pubmed.ncbi.nlm.nih.gov/42173116/) corresponde al resumen gráfico corregido en línea el 22/05/2026; no contar como guía adicional. |
| [Baveno VII, texto completo §6](https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/) | Consenso dirigido a hipertensión portal/hemorragia variceal. [Corrigendum PMID 35431106](https://pubmed.ncbi.nlm.nih.gov/35431106/) registrado como relacionado al original PMID 35120736; no contar como otro consenso. Cotejar la edición final al cerrar revisión. |

Queda pendiente identificar y contrastar guía colombiana vigente aplicable, protocolos locales de referencia, sangre y medicamentos, capacidad de endoscopia (no inferir disponibilidad por un registro de habilitación), y formularios de farmacia de las presentaciones reales. No se declara que las fuentes internacionales agoten toda la evidencia.

## Casos simulados y pruebas

- Caso A: valores ficticios completos sin alarma, GBS calculable; resultado no equivale a orden de alta.
- Caso B: BUN no registrado (campo ausente, vacío o espacios), GBS no calculable; no sustituir por cero.
- Caso C: inestabilidad identificada y luego cambiada a «no» en la simulación; la ruta de alarma permanece bloqueada para bajo riesgo.
- Caso D: sospecha variceal en un centro sin endoscopia; la futura rama debe distinguir urgencia, valoración, recursos y traslado, no usar los criterios de no variceal por defecto. Pendiente de revisión, no existe implementación específica.

El test tests/sda-gbs-input.cjs ejecutó los manejadores reales en un formulario simulado y verificó casos A–C, límites del cálculo actualmente codificado y enlace correcto. Antes del cambio, un BUN ausente (FormData devuelve null) se convertía a cero y producía 0 puntos en el caso ficticio. Ahora se rechaza. No se modificó la fórmula GBS, no se verificó el comportamiento de un navegador real ni la validez clínica de los umbrales. Caso D y simulación en iPad pendientes.

## Registro para completar por el revisor

- Revisor y fecha:
- Identificador de versión / rama:
- Puntos 01–09: conforme / requiere corrección / pendiente (registrar por separado).
- Cotejo de dosis, vía, intervalo, duración, ajuste, contraindicación, dilución, velocidad, compatibilidad y monitorización: pendiente de revisión con medicina de urgencias y farmacia.
- Validación de casos, accesibilidad y condiciones de traslado: pendiente.
- Dictamen final: **No aprobado** hasta cierre de revisión profesional documentada. No habilitar uso asistencial ni publicar el contenido pendiente.
