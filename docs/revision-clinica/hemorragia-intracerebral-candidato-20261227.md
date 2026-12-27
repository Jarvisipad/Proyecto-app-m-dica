# Hemorragia intracerebral espontánea adulta — flujograma candidato para revisión

Fecha de consulta: 27/12/2026. Rama de desarrollo, base d27f6bf4d7d475a90a597a460ca9c5d79dd53b8f. Área Urgencias / Neurológico / Déficit neurológico agudo. Subrama de una de las 94 entradas, no patología adicional contabilizada. **No aprobado, no incorporado al motor, no usar como orden médica. Pendiente de validación clínica por Emiro.** La ruta isquémica, hemorragia subaracnoidea, trauma, transformación hemorrágica posterior a trombólisis, trombosis venosa cerebral y poblaciones especiales requieren protocolos separados.

## Fuentes principales y alcance

- [AHA/ASA, Ziai y cols., guía de hemorragia intracerebral espontánea de 2026](https://doi.org/10.1161/STR.0000000000000541), publicación electrónica 17/12/2026, [PMID 43202381](https://pubmed.ncbi.nlm.nih.gov/43202381/), reemplaza la edición 2022. PDF de la edición anticipada consultado por secciones; búsqueda de errata específica sin resultado al corte, reexaminar antes del cierre. Clases COR y LOE según la fuente, no equivalentes a una aprobación colombiana.
- [ESO/EANS 2025](https://eso-stroke.org/wp-content/uploads/2025-ESO-ICH-guideline-ESOC.pdf), PICO 2 y paquete de cuidados (pp. 41 y 209 PDF): contraste europeo, no copiar sus umbrales de forma combinada.
- [AHA/ASA, isquemia aguda 2026](https://doi.org/10.1161/STR.0000000000000513), §3.2, §4.3, Tabla 8; únicamente para diferenciar ramas.
- [MinSalud/IETS, GPC 54 de 2015](https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/CA/gpc-profesionales-ataque-cerebro-vascular-isquemico.pdf), pp.25,34,54. Alcance isquémico: excluye hemorrágico; útil para reconocimiento de síndrome, no como evidencia terapéutica de hemorragia. [IETS ficha de alcance](https://iets.org.co/guia-de-practica-clinica-gpc-para-el-diagnostico-tratamiento-y-rehabilitacion-del-episodio-agudo-del-ataque-cerebrovascular-lsquemico-en-poblacion-mayor-de-18-anos/). Se localizó [manual urgencias antiguo, tomo III](https://www2.minsalud.gov.co/Documentos%20y%20Publicaciones/Gu%C3%ADas%20para%20manejo%20de%20urgencias%20-Tomo%20III.pdf#page=174), insuficiente para sustituir evidencia reciente. No se localizó una GPC nacional específica vigente de hemorragia espontánea en la búsqueda focalizada; no demuestra inexistencia. [Editorial ACN 2024, código integral](https://actaneurologica.com/index.php/anc/article/view/1912), apoyo contextual, no GPC.
- [Resolución 926/2017, art.14–17](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_0926_2017.htm) y [SEM MinSalud](https://www.minsalud.gov.co/salud/prestacion-servicios/Paginas/Sistema-de-emergencias-medicas-SEM.aspx): coordinación de traslados por CRUE, habilitación y oportunidad. No implican disponibilidad de neurocirugía local, medicamentos ni ambulancia específica. No trasladar el 911 estadounidense a Colombia.

## Hallazgos priorizados y decisiones pendientes

| ID | Texto/comportamiento actual | Riesgo y criterio documental | Propuesta para revisión |
|---|---|---|---|
| HIC01 crítico | El simulador stroke24 prioriza bleed===true antes de validar imaging===true. | Caso contradictorio puede etiquetarse hemorrágico sin imagen. §3.1.2 rec.1 (1/A); GPC 54 no admite predicción clínica para distinguir subtipos. | Exigir informe de imagen válido y confirmado, diferenciar no disponible, no concluyente y confirmado. Mantener traslado sin clasificación cuando falta. No cambiar simulador en este lote. |
| HIC02 crítico | Manejo textual: evitar reducción indiscriminada de PA, sin rama específica. | Mezclar metas de isquemia/hemorragia puede causar hipoperfusión. AHA 2026 §2.1, §4.1, fig.2. INTERACT4 (abajo). | Separar antes y después de imagen. No activar objetivo intensivo hemorrágico con subtipo desconocido, ni aplicar una regla universal a PAS >220, ERC, hematoma grande o evolución tardía. |
| HIC03 crítico | Indica activar ruta neuroquirúrgica sin reversión. | Omite anticoagulante, última toma, dosis, función renal y antídoto específico; demora. AHA §4.2.1 rec.1–12. | Selección por agente y efecto residual, no por INR aislado. Ver cuadro de revisión farmacológica. No retrasar traslado por disponibilidad de pruebas avanzadas. |
| HIC04 alto | Sin rama antiagregante/plaquetas. | AHA §4.2.2 rec.3: daño (3/B-R) sin cirugía urgente; excepción aspirina y cirugía (2b/C-LD). Desmopresina de utilidad incierta. | Evitar transfusión automática por antiagregación; decisión neuroquirúrgica/hematológica y diferenciar trombocitopenia independiente. |
| HIC05 alto | Sin criterios de destino, tiempos ni reevaluación específica. | AHA §2.2 rec.2 (2a/C-EO), §4.3.1 y §4.5. | Registro de reloj de llegada, imagen, consulta, tratamiento y traslado; centro con unidad ACV y mayor capacidad según necesidad. No prolongar permanencia para completar metas inalcanzables. |
| HIC06 alto | Sin rama de hipertensión intracraneal o hidrocefalia. | §4.5 rec.1–5; no corticoides para esta indicación; profilaxis hiperosmolar no establecida. | Deterioro clínico activa evaluación urgente y neurocirugía; terapia hiperosmolar excepcional y supervisada (dosis/producto/monitorización sin conciliar), nunca rutina. |
| HIC07 alto | Falta distinguir convulsión real de profilaxis. | §4.4: tratar crisis clínicas/electrográficas; profilaxis indiscriminada sin crisis/patrón de alto riesgo no aporta beneficio; excepción selectiva EEG de 2026 (2b). | Vincular ruta de convulsiones solo tras verificación de fármacos; EEG especializado ante alteración no explicada. No extrapolar excepción a baja complejidad sin EEG. |
| HIC08 alto | Vigilancia genérica y destino de reperfusión. | §4.3.2, §4.3.4–5: seguimiento neurológico, deglución antes de vía oral, soporte fisiológico. | Destino específico hemorrágico; hoja de reevaluación y entrega. No alta automática ni limitar cuidados solo por escala. |
| HIC09 alto | Solo fuente isquémica en ficha. | Referencias insuficientes para hemorragia. | Agregar fuentes de este expediente únicamente después de cotejo médico. |
| HIC10 alto | Sin antídotos documentados para anticoagulación. | CUM/Acta local de idarucizumab verificados parcialmente, falta IPP final. | Resolver discrepancias de contraindicaciones, repetición y reanudación antes de una pauta ejecutable. |
| HIC11 alto | Diagnóstico diferencial sin ramas explícitas. | GPC54 p.34, guía isquémica §3.2 y AHA hemorrágica §3.1–3.2. Una TC sin sangrado no basta para declarar elegibilidad de reperfusión. | Diferenciar hipoglucemia, crisis/postictal, traumatismo, cefalea en trueno, migraña y otros imitadores; persistencia de sospecha exige evaluación. |
| HIC12 alto | No documenta capacidad local de TAC, monitor continuo, farmacia, transporte. | SEM/CRUE y AHA 2026 §2.1 / §4.3.1. | Hoja previa de capacidad y plan explícito de remisión. Los faltantes farmacológicos y clínicos no se adjudican a IPS. |

## Mapa de decisiones para adaptación (borrador de diseño, no algoritmo ejecutable)

```mermaid
flowchart TD
 A["Sospecha de ACV adulto · identificar tiempo y signos"] --> B{"Estabilidad ABCDE"}
 B -->|Inestable| C["Soporte vital y aviso CRUE en paralelo"]
 B -->|Estable| D["Código ACV y evaluación inicial"]
 C --> D
 D --> E{"Imagen cerebral disponible y concluyente"}
 E -->|No| F["Traslado urgente con subtipo no determinado"]
 E -->|Sí| G{"Hallazgo"}
 G -->|Sin hemorragia aguda| H["Ruta isquémica / imitadores · elegibilidad separada"]
 G -->|Otro tipo de hemorragia| I["Ruta específica: HSA / trauma / otra"]
 G -->|Hemorragia intracerebral espontánea| J["Código HIC · consulta centro receptor"]
 J --> K{"Riesgo de deterioro, hidrocefalia o necesidad de soporte"}
 K -->|Sí| L["Neurocirugía y neurocrítico · estabilizar antes de transporte"]
 K -->|No identificado| M["Unidad ACV · vigilancia durante traslado"]
 J --> N["Cotejar plan de presión y coagulación con equipo receptor"]
 N --> O["Rama de presión individualizada · sin orden automática"]
 N --> P["Rama de anticoagulante específico · sin orden automática"]
 L --> Q["Reevaluación y entrega documentada"]
 M --> Q
 O --> Q
 P --> Q
 F --> Q
```

**Datos de evaluación inicial a documentar**, sin retrasar imagen/remisión: última vez sin síntomas, evolución, escala neurológica y Glasgow, glucemia, signos vitales, saturación, antecedentes/medicamentos (incluidos anticoagulante exacto, última toma, dosis, función renal y tratamiento antiamiloide), trauma, signos de convulsión. Hemograma y plaquetas, coagulación (TP/INR/TTPa según agente), renal/electrolitos, ECG y troponina cuando disponibles; interpretar con contexto, buscar pruebas específicas si accesibles. No usar INR normal para excluir anticoagulantes directos. TAC simple preferida para confirmación; RM alternativa si equiparable en tiempo; TAC de control en deterioro y para expansión en primeras 24 h según equipo especializado. Estudios etiológicos vasculares no sustituyen imagen inicial ni retrasan remisión. AHA §3.1.1–3.2; GPC54 p.34.

**Metas documentales, no órdenes.** AHA 2026 §2.2 rec.2 sugiere indicadores de llegada-imagen ≤25 min, reversión indicada y valoración neuroquirúrgica ≤60 min, inicio del control de PAS ≤60 min y llegada a rango objetivo ≤30 min desde inicio (indicador del paquete, no igual a límite obligatorio). §4.1 rec.1 (1/A) rango PAS 130–140 mmHg, 30–60 min desde inicio, PAS inicial 140–220 y mayor beneficio en NIHSS <20, volumen <30 mL y temprano; sin embargo su sinopsis menciona PAS inicial 150–220. Registrar discordancia 140–149, no convertirla en regla automática. Rec.2 (2a/B-NR) PAS >220 en HIC leve-moderada: descenso más lento o relativo inicial <30%; fig.2 considera también ERC, volumen >30 y >6 h. Rec.4 (2a/B-NR) individualiza hematoma grande, NIHSS ≥20 o cirugía. El límite inferior 130 en sinopsis es señal para detener descenso. ESO/EANS 2025 PICO2 propone <140 en HIC menor/moderada y evitar <110 o caída >70; esa protección mínima no es el objetivo AHA 2026. No combinar números ni extrapolar metas a isquemia. Decisión HIC02 requiere especialista y análisis de perfusión/función renal; no crear una fórmula de ajuste.

[INTERACT4](https://doi.org/10.1056/NEJMoa2314741): ensayo aleatorio en ambulancia, subtipo inicialmente desconocido; resultado global neutro, subgrupos con efectos en direcciones opuestas (OR común desfavorable 0,75 hemorrágico vs 1,30 isquémico). Apoya no imponer reducción intensiva si no hay imagen. AHA §2.1 distingue traslado inicial no urbano de bypass universal; no implica enviar pacientes a una IPS sin capacidad ni desviar rutas que define el CRUE.

## Cuadro farmacológico para revisión médica (no habilitado)

| Situación/candidato | Evidencia y datos precisos disponibles | Falta para cerrar, no clasificar como IPS |
|---|---|---|
| HIC confirmada, PAS alta: antihipertensivo IV titulable | AHA §4.1; objetivos condicionados arriba. Labetalol 5 mg/mL: expediente previo vademecum-productos-labetalol.json, no trasladar esquema obstétrico al ACV | Conciliar dosis IV, repeticiones/máximo/infusión, contraindicación bradicardia/bloqueo/asma, alternativas (nicardipino si registrado y disponible), preparación, velocidad, monitorización y protección renal/cerebral. No usar nifedipino sublingual ni fármaco oral automático. |
| Sangrado relacionado con antagonista vitamina K | AHA §4.2.1 rec.3–5: preferencia por PCC 4 factores con INR ≥2 frente a plasma; vitamina K IV 10 mg una vez después de reemplazo de factores; INR 1,3–1,9 consideración individual de PCC | Producto y dosis según peso/INR, factor IX UI, máximos, reconstitución, velocidad, trombosis, control INR y ficha IV vitamina K; plasma alternativo especializado, no intercambiar PCC 3/4/aPCC. |
| Dabigatrán con efecto residual clínicamente significativo | Idarucizumab: AHA §4.2.1 rec.6 (2a/B-NR); INVIMA concepto 2025: 5 g IV = 2 viales, cada 2,5 g/50 mL; en infusiones consecutivas cada una 5–10 min o bolo. Producto 50 mg/mL, no mezclar, vía exclusiva con lavado salino 0,9%. Ver vademecum-productos-idarucizumab.json. | IPP colombiano final no obtenido; confirmar contraindicaciones, repetición, velocidad de bolo y stock, no calcular automáticamente. Riesgo trombótico y reacción de hipersensibilidad, valorar sorbitol. No sustituir por protamina. |
| Dabigatrán cuando no hay antídoto específico | AHA §4.2.1 rec.9–10 (2b/C-LD): valorar PCC 4F/aPCC o depuración renal en centro especializado | Dosis, preparación, criterios de selección, disponibilidad, contraindicaciones, traslado y monitorización sujetos a revisión documental especializada. No asumir equivalencia al antídoto. |
| Inhibidores directos Xa | AHA §4.2.1 rec.7 (2b/B-NR): PCC 4F/aPCC posibles. Andexanet excluido de la guía por situación regulatoria EE. UU., no prueba situación INVIMA; consultar regulación nacional y guía europea. | Evidencia comparativa y fichas; no usar idarucizumab ni protamina. No automatizar PCC. |
| HNF / HBPM | AHA §4.2.1 rec.11–12 (2a/2b C-LD): protamina IV, reversión HBPM parcial. Dossier previo falla-aguda-reversion-heparinas-20261227.md resuelve identidad parcial y riesgos UI/mg. | Tiempo/dosis residual, sal exacta, CUM/inserto final, velocidad/repetición y riesgo hemodinámico; no extrapolar. |
| Ingesta reciente DOAC | AHA rec.8 (2b/C-LD): posible carbón activado en casos seleccionados | Riesgo aspiración/vía aérea, tiempo exacto, dosis, contraindicaciones y preparación. Nunca por vía oral sin evaluación; no retrasar traslado. |
| Crisis convulsiva; deterioro por hipertensión intracraneal | §4.4, §4.5: distinguir crisis, edema/expansión, hidrocefalia; terapia de rescate solo indicada. | Conciliar benzodiacepina y segunda línea en ruta convulsiones + ajuste, dilución y vigilancia; NaCl hipertónico/manitol según indicación/producto y función renal. No profilaxis rutinaria ni corticoide para PIC. |

**Idarucizumab detalle de contraste:** [Acta 07/2025 SEMPB quinta parte §3.8.6, pp.8–13](https://www.invima.gov.co/biblioteca/preview/122904), concepto favorable a modificación del registro, no IPP final. Advertencia en p.10 por intolerancia hereditaria a fructosa (4 g sorbitol por dosis); no ajuste renal según concepto, aunque exposición cambia; seguridad pediátrica no establecida, gestación balance individual y lactancia sin datos. [Ficha AEMPS §4.2–4.4 y 6.6](https://cima.aemps.es/cima/dochtml/ft/1151056001/FT_1151056001.html) coincide en presentación, permite segunda dosis en situaciones específicas con alteración de coagulación y vigilancia de posible rebote. Diferencia jurisdiccional: ficha europea §4.3 no consigna contraindicación formal, concepto colombiano sí contra hipersensibilidad. No sustituir la norma local. No se encontró esquema expreso de segunda dosis en posología del concepto colombiano p.12; no inferir repetición o máximo diario. No traducir el permiso general del producto de reanudar dabigatrán a las 24 h tras hemostasia a una regla de reinicio pos-HIC; decisión individual según AHA §8.1.3. [RE-VERSE AD](https://doi.org/10.1056/NEJMoa1707278) cohorte abierta 503 casos, 98 intracraneales entre 301 con sangrado; desenlace primario de laboratorio, no prueba aleatorizada de reducción de mortalidad por HIC. Registrar lote y reacción, nuevamente no orden médica.

## Reevaluación, destino y entrega

Vigilancia durante estabilización/traslado: reevaluar ABC, consciencia, déficit, pupilas, saturación, PA, frecuencia cardiaca, temperatura y glucemia; registrar cambios, intervenciones, respuesta, hora y comunicación al receptor. El equipo debe definir periodicidad según gravedad y capacidad de transporte; no asumir monitor UCI en la IPS básica. Escalamiento ante deterioro, compromiso vía aérea, hipoxemia, inestabilidad, convulsión, signos de hipertensión intracraneal o expansión. HIC/IVH con hidrocefalia clínica requiere centro neuroquirúrgico (§4.3.1 y §4.5); tamaño grande, infratentorial, IVH o deterioro justifican valoración especializada. Sin indicación de UCI inicial: unidad ACV, no alta. Evaluar deglución antes de ingesta, seguimiento y prevención secundaria por equipo receptor; no límites terapéuticos automáticos por puntaje o pronóstico. Criterios detallados de intervención quirúrgica, control seriado, tromboprofilaxis y rehabilitación no cerrados; no se pretenden prescribir desde baja complejidad.

## Matriz de cierre y validación

| Criterio | Dictamen documental |
|---|---|
| Población y diferencial | Corregir HIC01/11: separar subtipos y límites. |
| Valoración/imagen, tiempo y destino | Conforme a fuentes en el borrador; falta revisión humana de adaptación y de flujo sin TAC. |
| Decisión estable/inestable | Candidato de diseño; pruebas sintéticas, no clínica. |
| Manejo farmacológico | Sin verificar integralmente: cuadro anterior; solo evidencia parcial por agente y una presentación nueva. |
| Seguridad y contraindicaciones | Corregir HIC02–04/06–08, vigilar diferencias entre fuentes; IPP local insuficiente. |
| Seguimiento, remisión y disposición | Candidato; no alta; frecuencia de reevaluación y destino operativo pendientes. |
| Bibliografía nacional/internacional | Guía AHA nueva y contraste europeo identificados; no localizada GPC nacional específica actual. |
| Dependencias IPS | Solo disponibilidad real de TAC, traslado, monitorización, medicamentos y competencias confirmadas; el resto sigue siendo trabajo documental/clínico. |
| Validación | Pendiente de validación clínica por Emiro y revisión especializada/farmacéutica. No publicar. |

Pruebas: se evalúan casos ficticios de stroke24 actual, identificando el defecto HIC01 sin intervenir; se coteja estructura del mapa, rutas, referencias y cantidades de presentación. No se programó una calculadora clínica, ni se probó la UI, ni se obtiene aprobación.
