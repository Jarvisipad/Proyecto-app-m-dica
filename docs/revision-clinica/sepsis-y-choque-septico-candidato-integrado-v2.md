# Sepsis y choque séptico en adultos — candidato integrado v2

**Borrador para revisión médica de Emiro. No aprobado, no constituye protocolo asistencial ni prescripción. No publicar.**
Consulta: 27/12/2026, Colombia. Base: 7c12bfd2a17c8b1babb93f3b5227ef54ab766e3c, index.html 20f0fa216eacd877463931d62d762bc5723aef22. Complementa, no sustituye, [la revisión inicial](sepsis-y-choque-septico.md). Una entidad clínica, dos entradas de catálogo: Urgencias / Infecciones / Sepsis y Urgencias / Protocolos adicionales / Sepsis y choque. Adultos no gestantes; derivar embarazo/puerperio, pediatría e inmunosupresión de alto riesgo a evaluación específica. No se modifica el HTML.

## Riesgos y decisiones para el flujograma

| ID | Texto o elemento actual | Contraste, riesgo y propuesta de corrección candidata | Estado |
|---|---|---|---|
| SEPSIS-13 | clinicalNotes.Sepsis.therapy, referencia de noradrenalina 2021 | SSC 2026 [S1] reafirma preferencia por noradrenalina; diferencia fracaso de titulación, falta de vasopresina y disfunción cardíaca. No tratar adrenalina como intercambiable ni usar dosis de paro. Integrar discriminadores H1–H4. | Corregir referencia y ampliar rama |
| SEPSIS-14 | sepsis21: alta probabilidad, 1 h; posible sin choque, 3 h | HUN 2023 [S3] p.46 deja 3 h desde diagnóstico en alto riesgo salvo neuroinfección/choque. SSC 2026 [S1] exige distinguir probable/definida y posible sin choque y empieza el reloj al reconocimiento/sospecha. Adoptar esta distinción para revisión, sin esperar diagnóstico definitivo. | Conforme a SSC en simulador; discrepancia histórica documentada |
| SEPSIS-15 | 30 mL/kg en 3 h, no orden automática | [S1] añade peso y cotratamiento individualizado; [S3] p.45 favorece cristaloide balanceado, [S5] muestra riesgo de protocolos agresivos en otros contextos con recursos limitados. Reevaluación desde inicio; no forzar volumen por falta de lactato ni aplazar vasopresor si hay choque inestable. | Completar rama y criterio calidad |
| SEPSIS-16 | Mapa indica presión y traslado sin metas | [S1] distingue objetivo inicial PAM general 65 mmHg y rango inicial 60–65 en ≥65 años, este último condicional/baja. No convertir en regla universal de descenso en ancianos ni ignorar perfusión. Si no hay monitorización adecuada, remisión inmediata en paralelo. | Corregir |
| SEPSIS-17 | Antibiótico según foco sin esquema | [S1,S4,S7,S8] diferencian foco, MDR, alergia, función renal, disponibilidad y fuente. Candidato urinario con referencias concretas abajo; las dosis de ensayo no son receta. No tratar toda sepsis con ceftriaxona ni sumar anaerobicida automáticamente. | Parcial, completar ficha de cada agente |
| SEPSIS-18 | No define control anatómico del foco | [S1] propone control temprano idealmente en 6 h cuando indicado, certeza muy baja; [S3] sección 2 y [S8] destacan diagnóstico anatómico. Trasladar de inmediato si drenaje/cirugía no disponibles, no esperar 6 h al decidir. | Completar |
| SEPSIS-19 | No hay estrategia de reevaluación antimicrobiana | [S3] p.50 orienta 7–10 días en muchos casos, 5–7 seleccionados; [S1] favorece cursos más cortos tras control adecuado sin fijar número universal. [S7] exclusiones importantes en ensayos. Documentar revisión diaria, cultivos y foco; no duración fija ni alta automática. | Corregir |
| SEPSIS-20 | No especifica infusión beta-lactámica | [S1] mantenimiento prolongado tras dosis inicial (fuerte/moderada); cada producto requiere estabilidad, volumen final, compatibilidad, bomba y ajuste renal. No transformar la dosis de ensayo en una receta de infusión. [S4] programa PROA como soporte institucional. | Bloqueado para administración automática |
| SEPSIS-21 | Ausencia de herramientas/laboratorio | [S1] cultivos y lactato no son filtro de ingreso ni exclusión, procalcitonina no determina inicio; [S3] p.46 toma de cultivos sin retrasar. Registrar no disponible, vigilancia y traslado. | Completar rama |
| SEPSIS-22 | Fuentes clínicas 2026 sin errata cotejada | [S2] corrección editorial de cuatro apellidos, no modifica recomendaciones. Edición ICM y CCM son la misma guía. No se encontró errata vinculada en ficha CCM revisada. | Conforme en corrección identificada, no aprobación |
| SEPSIS-23 | Sin diferenciación de datos ausentes y baja sospecha | sepsis21 distingue gravedad desconocida y baja probabilidad; no hay ruta de deterioro/reevaluación repetida tras decisión. Agregar nodos A0/A1/R1/R2, no permitir alta por información faltante. | Parcial |
| SEPSIS-24 | Fármacos sin correspondencia de producto | Cotejo de expedientes existentes D1–D4: ninguna ficha final local verificada, no usar dosis de hemostasia GI, paro cardíaco ni choque cardiogénico por analogía. | Bloqueado para prescribir |

## Mapa candidato (para maquetación y revisión, no motor clínico)

Las flechas representan relaciones del documento, no una secuencia que obligue a terminar exámenes antes de actuar. En inestabilidad, evaluación, soporte y llamada de remisión se hacen en paralelo. Los puntos H y F son ramas simultáneas, no sustitutos. En ausencia de información, regresar a evaluación, nunca dar alta.

| Nodo | Acción o pregunta candidata | Transición |
|---|---|---|
| A0 | Confirmar alcance adulto no gestante y signos ABCDE. Fuera de alcance, evaluación específica. | A1, X1 |
| A1 | Sospecha de infección, disfunción nueva/perfusión y alternativas: hemorragia, anafilaxia, cardiogénico/obstructivo y otras causas según contexto. Registrar hora de reconocimiento. | A2 |
| A2 | ¿Choque/hipoperfusión o gravedad incierta? Priorizar evaluación y estabilización. | A3, A4, A1 |
| A3 | Choque posible/probable/definido: antimicrobiano temprano idealmente antes de 1 h y soporte en paralelo. No esperar pruebas. | B1, H1, F1, X1 |
| A4 | Sin choque: separar probable/definida, posible y baja probabilidad. | A5, A6, A7 |
| A5 | Probable/definida: ventana ideal 1 h desde reconocimiento. | B1, F1, R1 |
| A6 | Posible sin choque: investigación acotada; persistencia de sospecha, ventana 3 h desde primera sospecha; deterioro cambia a A3. | A3, A5, A7, B1, R1 |
| A7 | Baja probabilidad sin choque: evaluación alternativa y vigilancia estrecha; diferir antibiótico bajo reevaluación, no alta automática. | R1 |
| B1 | Hemocultivo si puede obtenerse sin demorar, cultivos del foco, lactato, hemograma, creatinina/electrolitos, glucemia, otros según clínica. Si falta un recurso, explicitar limitación. | F1, H1, R1 |
| H1 | Reanimación: cristaloide isotónico; reevaluar signos de perfusión y sobrecarga. En choque inestable valorar apoyo vasoactivo concurrente con equipo competente. | H2, R1, X1 |
| H2 | Hipotensión persistente o respuesta insuficiente: revisar volumen, perfusión y objetivo individual de PAM. Noradrenalina como referencia de primera línea, producto/protocolo verificables. | H3, R1, X1 |
| H3 | Si requiere escalamiento: diferenciar necesidad creciente de noradrenalina, vasopresina disponible o no, disfunción cardíaca y persistencia de hipoperfusión. | H4, R1, X1 |
| H4 | Choque refractario: cuidado crítico; considerar adyuvantes únicamente en sus indicaciones, sin orden automatizada. | X1, R1 |
| F1 | Identificar foco y riesgo de resistencia: urinario, respiratorio, abdominal, piel, SNC, otro o desconocido. | F2, F3, F4, F5, F6 |
| F2 | Foco urinario: estratificar gravedad, antecedentes de cultivos/antibióticos, alergia y función renal, antibiograma pertinente, obstrucción. | F7, R1, X1 |
| F3 | Foco pulmonar: NAC vs hospitalaria, riesgo MRSA/Pseudomonas, necesidad ventilatoria; no confundir pauta estándar de NAC con choque sin foco. | F7, R1, X1 |
| F4 | Foco abdominal: evaluar perforación, absceso, obstrucción u otra fuente que requiera control; cobertura según riesgo anaerobio/MDR. | F7, R1, X1 |
| F5 | Piel/tejido profundo o sospecha SNC: identificar urgencia quirúrgica/neurológica; trasladar y consultar protocolo de foco específico. | F7, X1 |
| F6 | Foco no localizado: repetir examen, buscar fuente tratable, cobertura empírica por probabilidad y resistencia; no receta única. | F7, R1, X1 |
| F7 | Comparar opción empírica con foco, alergia, función renal/hepática, historial, formulación y administración según protocolo validado. Activar control del foco. | R1, X1 |
| R1 | Revalorar repetidamente conciencia, oxigenación, presión/pulso, llenado capilar, diuresis, tolerancia a fluidos, evolución de infección y disponibilidad de transporte. | A3, H2, F1, X1, R2 |
| R2 | Evaluación en hospital/receptor: resultados, necesidad de desescalada, duración según foco/control, revisión de complicaciones y recuperación. Alta solo por decisión clínica independiente. | R1, X1, Z1 |
| X1 | Remisión/traslado en paralelo: notificar receptor, registrar soporte y medicamentos ya recibidos, accesos, tiempo, limitaciones y evolución. | R1, Z1 |
| Z1 | Entrega documentada al equipo responsable; seguimiento por ruta hospitalaria, no alta calculada por este documento. | Fin documental |

## Detalles científicos de las ramas

### Reanimación y recursos

- [S1] propone cristaloides para hipoperfusión por sepsis/choque y referencia ≥30 mL/kg IV en primeras 3 h con certeza baja, peso real o ajustado/ideal en IMC >30; la tolerancia manda. Balanceado preferido; excepción TCE: salina 0,9%. Evitar almidones. No sumar bolos automáticamente para normalizar lactato.
- Hipotensión con signos de choque inestable puede requerir cristaloide y vasopresor al tiempo, individualizado. El acceso periférico inicial puede evitar demoras (certeza muy baja), pero SSC no determina calibre, localización, dosis o duración periférica. Exige protocolo institucional, vigilancia y manejo de extravasación; no inventar estos detalles.
- [S5] ensayo aleatorizado Zambia, 209 analizados, 89,5% VIH; protocolo temprano combinado frente a atención usual, mortalidad hospitalaria 48,1% frente a 33,0%, RR 1,46 (IC95% 1,04–2,05). Medianas de líquidos 3,5 frente a 2 L en 6 h. No atribuir causalidad exclusivamente a un componente ni copiar un esquema zambiano a Colombia.
- [S6] CLOVERS, 60 centros EE. UU., aleatorización después de 1–3 L: el enfoque restrictivo (vasopresores antes) no produjo diferencia significativa de mortalidad al día 90 frente al liberal. No demuestra equivalencia universal ni se extrapola al primer contacto sin monitorización. [S1] permite estrategia posterior individualizada.
- [S1] noradrenalina primera línea; si necesidad creciente, vasopresina añadida; si PAM no adecuada con ambas, adrenalina añadida; si no existe vasopresina, se puede añadir adrenalina a noradrenalina. En disfunción cardíaca concomitante existe opción de noradrenalina o adrenalina de primera línea (condicional, muy baja); inotropía adicional si hipoperfusión persiste pese a volumen y PAM adecuados. Corticoide IV en choque, condicional/baja. Esto no autoriza su uso sin preparación segura. No convertir la dosis de adrenalina de paro en infusión de sepsis.

### Tratamiento por foco, candidato farmacológico no operativo

| Foco y criterio | Evidencia para escoger | Dosis de contraste documental, no receta |
|---|---|---|
| Urinario complicado con sepsis | IDSA 2025 [S7] permite escoger cefalosporina de 3.ª/4.ª generación, carbapenémico, piperacilina/tazobactam o fluoroquinolona según evaluación y susceptibilidad; no equiparar todos. En sospecha de obstrucción, control urológico urgente. Nitrofurantoína/fosfomicina oral no son tratamiento de urosepsis o pielonefritis. | Tabla 2.1 de ensayos en función renal normal: ceftriaxona 1–2 g IV cada 24 h; cefepima 1–2 g IV cada 8–12 h; meropenem 1 g IV cada 8 h; piperacilina/tazobactam 4,5 g IV cada 8 h. Son esquemas de estudios de IVU complicada, no dosis aprobadas de choque séptico ni esquemas de infusión derivados de SSC. |
| NAC grave, sin riesgo específico de resistentes | IDSA ruta NAC [S9] tabla 4: betalactámico junto a cobertura de atípicos (no monoterapia estándar de NAC grave). Diferenciar inmunosupresión, neumonía hospitalaria y riesgo MRSA/Pseudomonas. | Ejemplo de tabla 4: ceftriaxona 2 g IV cada 24 h más azitromicina (ficha pendiente de cotejo local). No transferir a neumonía de otro origen. |
| Abdominal complicada | [S1] cobertura anaerobia cuando corresponde; [S8] actualización IDSA 2024 es diagnóstico/riesgo/microbiología, no reemplazo completo de tratamiento de 2010. No convertir sus tablas previas en esquema actual sin cotejo. Priorizar drenaje/cirugía según diagnóstico. | Verificar guía terapéutica y productos para foco concreto antes de seleccionar combinación, dosis, vía, dilución y tiempo. |
| Piel profunda/SNC, foco desconocido, hospitalario | [S1] especificidad de resistencia y control del foco; [S3] p.46–48 y [S4] PROA. Diferenciar urgencia de desbridamiento, neuroinfección, dispositivos y colonización previa. | No extrapolar dosis de urinario o NAC. Revisar ruta específica y antibiograma. |

En urosepsis, [S7] solo usa antibiograma si corresponde a la institución, población y últimos 12 meses, con umbrales modelados de sensibilidad ≥90% en choque o ≥80% sin choque. No asumir que no disponer del antibiograma significa susceptibilidad ni aplicar esos cortes a otras infecciones. La recomendación de mantenimiento prolongado de betalactámicos [S1] es posterior a dosis inicial; no prolongar cualquier fármaco por defecto. Confirmar estabilidad durante infusión y compatibilidad, función renal, alergia, ajuste y monitorización de cada producto. La selección final, reconstitución, dilución, velocidad, duración y alternativa requieren cotejo individual con inserto local y PROA; ni esta matriz ni las fichas de otra indicación son órdenes.

### Correspondencia documental con vademécum existente (sin sumar registros de nuevo)

- D1 [Noradrenalina](vademecum-productos-noradrenalina.json), SHA ff8dbd12f2484f67fd412f10d6df86287de14428: 3 expedientes/14 CUM, 12 activos nominales. Acta INVIMA 12/2025 §3.1.13.4: 4 mg base/4 mL, 7,975 mg sal; ejemplo de 4 mg/1.000 mL con dextrosa, no generalizar. No se verificó inserto final. Acta 08/2026 y MVND noviembre consignan riesgo de oferta.
- D2 [Adrenalina](vademecum-productos-adrenalina.json), SHA d9dd36c20d69f25a27049d7c1418df16f4633973: 5 expedientes/30 CUM, 23 activos nominales. Acta 16/2020 y 11/2021, distintas indicaciones, cero insertos finales. No reutilizar bolo de paro/anafilaxia en choque séptico.
- D3 [Dobutamina](vademecum-productos-falla-aguda.json), SHA 879f2cd4b98d64f667cf014876329548cafcc6ed: subgrupo 4 expedientes/26 CUM, 20 activos nominales, cero insertos finales. La ficha de falla cardíaca no valida infusión en sepsis.
- D4 [Ceftriaxona IV](vademecum-productos-ceftriaxona-iv.json), SHA 8ab88044de4f041f43ee2c48984d1194a810fdb0: 14 expedientes/57 CUM IV explícitos, 45 activos nominales, no inserto final. Excluir presentación IM con lidocaína y vía parenteral ambigua; no mezclar con soluciones que contengan calcio. La pauta profiláctica en sangrado de cirrosis es otra indicación. No confundir contenido de frasco, diluyente y volumen final.
- Pendientes de expediente individual para cefepima, meropenem, piperacilina/tazobactam, azitromicina, vasopresina, hidrocortisona y demás alternativas, con concentración, dosis por estado renal/hepático, alergia, límites, estabilidad, dilución/velocidad, interacciones, administración y disponibilidad por registro. No se hizo nuevo conteo CUM en esta ronda ni se consideraron aprobadas las referencias anteriores.

## Fuentes primarias consultadas 27/12/2026

- S1. SCCM/ESICM, [SSC 2026 recomendaciones oficiales](https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026), secciones Screening/Biomarkers, Blood culture/lactate, Fluid resuscitation, MAP, Antibiotic initiation, Source control, Multidrug resistance, Anaerobic coverage, Beta-lactam antibiotics, Antimicrobial therapy, Vasopressors/Inotropes, corticosteroides e ICU admission. [PMID 41869847](https://pubmed.ncbi.nlm.nih.gov/41869847/), DOI 10.1097/CCM.0000000000007075; [PMID 41870560](https://pubmed.ncbi.nlm.nih.gov/41870560/), DOI 10.1007/s00134-026-08361-1, misma guía.
- S2. [Publisher Correction, ICM 52:1411–1413](https://link.springer.com/content/pdf/10.1007/s00134-026-08410-9.pdf), p.1411, [PMID 42084789](https://pubmed.ncbi.nlm.nih.gov/42084789/): solo nombres de autores.
- S3. [HUN/UNAL ECBE sepsis, primera edición marzo 2023](https://www.hun.edu.co/sites/default/files/2023-07/Sepsis_Primera_Edicion_ECBE.pdf), pp.25 alcance, 45–48 hemodinamia/antimicrobianos, 49–50 revisión diaria/duración, 50 criterios de UCI. Institucional, no guía nacional para baja complejidad ni sustituye SSC 2026.
- S4. [MinSalud Resolución 2471/2022](https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/resolucion-2471-de-2022.pdf), p.15 programa PROA, p.23 educación y resistencia. No fija aquí esquemas individuales de sepsis.
- S5. Andrews et al., JAMA 2017, [PMID 28973227](https://pubmed.ncbi.nlm.nih.gov/28973227/), DOI 10.1001/jama.2017.10913; ensayo en Zambia, desenlaces y recursos distintos.
- S6. CLOVERS, NEJM 2023, [PMID 36688507](https://pubmed.ncbi.nlm.nih.gov/36688507/), resumen primario de ensayo (texto completo no cotejado en esta ronda).
- S7. [IDSA IVU complicada 2025](https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections), pregunta 1 pasos 1–4; [resumen ejecutivo tabla 2.1 p.8 PDF](https://www.idsociety.org/globalassets/idsa/practice-guidelines/covid-19/treatment/executive-summary-final.pdf#page=8), título interno corresponde a IVU, no COVID pese a la ruta URL; [pregunta clínica 1](https://www.idsociety.org/globalassets/idsa/practice-guidelines/cuti/clinical-question-1-2025.pdf), p.2,23. Transición IV a VO únicamente tras evolución, estabilidad, opción activa y control de foco; ensayos excluyen frecuentemente choque, inmunosupresión y otras poblaciones.
- S8. [IDSA 2024 infección intraabdominal complicada](https://www.idsociety.org/practice-guideline/intra-abdominal-infections/), alcance diagnóstico/microbiología, no actualización completa de antibióticos.
- S9. [IDSA CAP Clinical Pathway](https://www.idsociety.org/globalassets/idsa/practice-guidelines/community-acquired-pneumonia-in-adults/cap-clinical-pathway-final-online.pdf), tabla 4 NAC grave, alcance adulto no inmunocomprometido. Pendiente reconciliar actualización ATS reciente y fuentes colombianas de NAC/sepsis por foco; no afirmar que esta tabla sea protocolo vigente de una IPS.
- Alcance nacional: no se identificó una guía nacional general adulta específica aplicable a baja complejidad en la búsqueda de esta ronda. La Resolución 3280/2018 incluye sepsis en ruta materna, no trasladar esa pauta a adultos no gestantes. Documentos D1–D4 preservan enlaces oficiales INVIMA y limitaciones.

## Control de completitud y pruebas

Actual: 94 entradas, 55 parciales, 7 vinculadas, 32 sin contenido específico; 0 cierres. Alcance de esta revisión: una entidad clínica vinculada a dos entradas. No se cuentan dos revisiones independientes. Valoración/tiempos y recursos: parcialmente cotejados; diferencial, control del foco y disposición: candidato aún no validado; farmacología: contraste parcial, no ejecutable; dosis y preparaciones bloqueadas por cotejo de producto, no solo por stock IPS. No se habilita un protocolo ni se modifica la clasificación de aprobación.

Prueba estructural del mapa: 24 nodos únicos, destinos válidos, todos alcanzables desde A0, Z1 único final documental; todos los nodos permiten alcanzar Z1, y A7 no conduce a alta automática. La salida fuera de alcance A0→X1 requiere evaluación específica, no protocolo de sepsis. Se verificó la función de simulación vigente con tests/sepsis-audit.cjs en el HTML exacto, seis escenarios, índice de medicamentos y cálculo dimensional histórico; ninguna prueba clínica real. No se realizó navegador/iPad ni pruebas de administración.
Revisor, fecha, dictamen y decisión: pendientes por Emiro; farmacia/IPS debe conciliar formulaciones, resistencia, recursos y transporte. No corresponde marcar el algoritmo como cerrado. 
