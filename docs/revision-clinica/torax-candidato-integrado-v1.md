# Tórax — candidato documental para adulto v1
Revisión 31/12/2026 Colombia. Borrador privado no aprobado, no ejecución asistencial ni modificación del motor. Identidad Urgencias / Trauma / Tórax. No usar en pacientes sin validación, protocolo IPS y recursos.

## Mapa propuesto
| Nodo | Decisión / acción | Conducta | Salidas | Fuentes |
|---|---|---|---|---|
| C01 | Ámbito | Adulto ≥18 con lesión torácica traumática reciente. Registrar tiempo, lesiones concomitantes, anticoagulantes, antecedentes y capacidades. No sustituye rutas de dolor torácico no traumático, pediatría ni valoración obstétrica. | adulto con trauma → C02 ; fuera de alcance → C32 | NICE, WSES |
| C02 | Valoración simultánea | Control de hemorragia externa crítica, vía aérea con protección cervical, ventilación y circulación, conciencia, exposición protegida. Obtener frecuencia respiratoria, SpO2, pulso, presión, ECG y perfusión sin demorar intervenciones vitales. | sin pulso → C03 ; vía aérea amenazada → C04 ; compromiso respiratorio o choque → C05 ; herida torácica abierta → C07 ; estable → C11 | NICE, CO, WSES, R2 |
| C03 | Paro traumático | Activar reanimación, distinguir causa médica primaria y tratar en paralelo hipoxia, hemorragia, causas obstructivas como tensión o taponamiento. Procedimientos de rescate solo personal entrenado y protocolo, no sustituyen acciones vitales. | circulación recuperada → C09 ; reanimación en curso → C30 | WSES, EU, NICE |
| C04 | Vía aérea / ventilación | Oxigenar y asistir ventilación si insuficiente; si se requiere vía aérea definitiva, activar personal experto, plan de rescate y capnografía. Tensión pleural posible puede empeorar con presión positiva; tratar amenaza en paralelo. | sospecha tensión con compromiso → C06 ; choque → C09 ; estabilización tras amenaza → C28 ; soporte no disponible → C28 | NICE, WSES, PRE, R2 |
| C05 | Diferenciar amenazas | Evaluar asimetría, ruidos respiratorios, distensión yugular, dolor, perfusión, enfisema, heridas y ultrasonido a pie de cama si no retrasa manejo. Ausencia de signo clásico no excluye amenaza. | tensión sospechada e inestabilidad o dificultad grave → C06 ; herida abierta → C07 ; hemorragia intratorácica probable → C08 ; posible taponamiento → C10 ; ninguna clara y compromiso persiste → C09 ; estabilidad recuperada tras compromiso → C28 | WSES, NICE, CO |
| C06 | Neumotórax a tensión | Con compromiso grave o inestabilidad, no esperar radiografía ni TC. Descompresión de emergencia por personal competente conforme a protocolo, seguida de drenaje definitivo y vigilancia de recurrencia. Si no existe capacidad, activar apoyo y traslado inmediatamente sin abandonar soporte vital. | respuesta o problema persiste → C09 ; equipo no disponible → C28 | NICE, WSES, PRE |
| C07 | Neumotórax abierto | Cubrir defecto con apósito apropiado según protocolo local y evaluar continuamente posible tensión; NICE describe oclusivo simple, WSES describe oclusivo de tres lados. Drenaje y reparación por equipo competente. No dejar sellado sin vigilancia ni alta. | signos de tensión → C06 ; compromiso o sangrado → C09 ; estable tras cobertura → C28 | NICE, WSES |
| C08 | Hemotórax inestable | Tratar hemorragia y compromiso ventilatorio en paralelo; drenaje indicado en inestabilidad independientemente de volumen estimado, por equipo competente. Activar sangre, control definitivo de fuente y cirugía. No esperar cifras de drenaje ni volumen de TC. | tratamiento inicial y choque → C09 ; drenaje presente con persistencia o recurrencia → C17 ; no capacidad → C28 | WSES, EU, EASTOLD |
| C09 | Resucitación y control de fuente | Control de hemorragia, acceso IV/IO, calentamiento, sangre y atención de lesiones asociadas. Restricción de cristaloides hasta control, no retrasar referencia por laboratorio. No aceptar hipotensión permisiva universal con lesión cerebral/medular. Revisar TXA si sangrado significativo y tiempo, sin duplicar. | sospecha taponamiento → C10 ; hemorragia o inestabilidad → C28 ; estabilizado después de amenaza vital → C28 | NICE, EU, PATCH, R1, R2, R3 |
| C10 | Taponamiento o lesión cardiaca penetrante | Sospechar en choque sin explicación suficiente después de trauma torácico. Ecografía pericárdica si disponible sin demorar cirugía; examen negativo no excluye si sospecha persiste. Activar equipo quirúrgico urgente. No convertir pericardiocentesis ni toracotomía en receta autónoma. | inestabilidad o alta sospecha → C28 ; estabilizado tras sospecha → C28 | WSES, NICE, CO |
| C11 | Imagen en estable | Si sospecha relevante sin compromiso grave, TC de tórax con contraste según pregunta clínica, especialmente politrauma; Rx/eFAST según disponibilidad y urgencia. No usar resultado negativo de eFAST o Rx como exclusión global. Si herida penetrante, seguir evaluación asociada incluso si imagen normal. | neumotórax → C12 ; hemotórax → C15 ; contusión/pared torácica → C19 ; lesión vascular o mediastinal → C23 ; posible lesión cardiaca cerrada → C22 ; sospecha asociada o trauma penetrante → C24 ; sin lesión relevante demostrada → C26 ; imagen indicada no disponible → C28 | NICE, WSES |
| C12 | Neumotórax estable | Cuantificar tamaño con método y modalidad, síntomas y oxígeno, evolución, ventilación positiva, hemotórax y capacidad de rescate. WSES ≤2 cm en recomendaciones; texto menciona margen apical hasta 3,5 cm. No equiparar con medición radial axial TC de 35 mm. | compromiso o crecimiento → C14 ; ventilación positiva o hemotórax asociado → C14 ; pequeño seleccionado y capacidad completa → C13 ; riesgo o datos insuficientes → C28 | WSES, PTX35, PTX2022, OPTICC |
| C13 | Observación pleural seleccionada | WSES plantea ≥24 h para neumotórax pequeño estable. Solo monitorización, imágenes seriadas y rescate inmediato disponibles. Regla TC 35mm excluyó hemotórax y ventilación; no alta tras una sola medición. | empeora → C14 ; observación completa estable y sin lesión asociada pendiente → C26 ; sin capacidad de observación → C28 | WSES, PTX35, PTX2022, OPTICC |
| C14 | Drenaje pleural o consulta | Neumotórax sintomático, creciente, compromiso o ventilación positiva requieren valoración de drenaje. OPTICC permite observación muy seleccionada con rescate inmediato en ventilación breve, no aplicable automáticamente a traslado sin recursos. | deteriora o tensión → C06 ; estable con necesidad de drenaje o decisión experta → C28 | WSES, OPTICC, EASTOLD |
| C15 | Hemotórax estable | WSES: pequeño <300 mL puede observarse; ≥500 mL drenaje; 300–499 mL zona sin regla automática. Tamaño estimado, síntomas, evolución y lesiones coexistentes orientan decisión. No usar estimación Rx como volumen exacto. | <300 mL y vigilancia segura → C16 ; 300–499 mL o medición incierta → C17 ; ≥500 mL o progresión → C17 ; inestabilidad → C08 | WSES, EASTHTX, EASTOLD |
| C16 | Observación hemotórax pequeño | Reevaluar constantes y repetir imagen durante vigilancia hasta 24h según WSES, con capacidad de drenaje/rescate. No asumir que observación es alta; clínica y tendencia mandan. | crecimiento o síntomas → C17 ; completa observación y reevaluación → C26 ; capacidad insuficiente → C28 | WSES, EASTHTX |
| C17 | Hemotórax significativo / drenaje | Evaluar drenaje por equipo competente. EAST 2021 favorece condicional catéter pequeño en estable; WSES describe tubo grande para sangre y en inestable. Evitar regla única de calibre. Registrar débito y tendencia, posición y clínica; no esperar umbral si choque. | inestable o sangrado activo → C08 ; retenido, fuga persistente o drenaje dudoso → C18 ; estable que requiere manejo especializado → C28 | WSES, EASTHTX, EASTOLD |
| C18 | Retención o fuga persistente | Revisar drenaje e imagen; si opacidad persiste tras drenaje, TC si factible. Consulta temprana para videotoracoscopia (EAST 2021 favorece ≤4 días para retenido); no segundo tubo ni fibrinólisis intrapleural automática. | evaluación quirúrgica → C28 | EASTHTX, EASTOLD, WSES, UPDATE |
| C19 | Pared torácica / contusión | Distinguir fractura costal, segmento inestable, contusión y deterioro respiratorio diferido. Evaluar respiración profunda/tos, dolor, oxígeno, fragilidad y comorbilidades. Analgesia multimodal y fisioterapia respiratoria según seguridad, no vendaje restrictivo. | respiración deteriorada → C20 ; segmento inestable o fracturas de alto riesgo → C21 ; lesión menor y estable → C26 ; lesión asociada → C24 | WSES, RIB, CWIS |
| C20 | Contusión con deterioro | Oxígeno titulado, soporte ventilatorio según estado, analgesia y evitar sobrecarga después de restituir perfusión. Ventilación no invasiva sólo paciente seleccionado, vigilado y posibilidad de rescate; no retrasar intubación indicada. No corticoide ni antibiótico rutinario para contusión aislada. | empeoramiento inmediato → C04 ; apoyo avanzado o ingreso → C28 | WSES, O2, NICE |
| C21 | Pared inestable / fijación | Evaluación especializada en estable con tórax inestable, múltiples fracturas muy desplazadas o dificultad persistente para ventilar/destete. WSES y CWIS favorecen intervención temprana seleccionada 48–72h; no operar inestable ni demorar transferencia hasta ventana. | valoración especializada → C28 | WSES, RIB, CWIS |
| C22 | Lesión cardiaca cerrada | ECG inicial y troponina I. ECG nuevo anormal o troponina elevada requiere monitorización; eco en hipotensión inexplicada o arritmia nueva persistente. Ambos normales en evaluación apropiada permiten descartar BCI según EAST, pero no otras lesiones; tiempo óptimo no establecido. No CK-MB rutinaria. | choque o arritmia persistente → C10 ; ECG o troponina anormales → C28 ; pruebas no disponibles o evaluación incompleta → C28 ; ambas normales y evaluación completa → C26 | BCI, WSES |
| C23 | Lesión aórtica o de grandes vasos | Si sospecha y estable, angio-TC urgente y equipo vascular/trauma. SVS 2026 diferencia grados I–II de manejo no operatorio, III estable reparación diferida si procede, IV emergencia; TCE concomitante cambia prioridad de presión. No betabloqueador automático ni inferir grado sin imagen. | alta sospecha o confirmación → C28 ; hipotensión → C09 ; descartada por equipo y sin otros riesgos → C26 | AORTA, SVS, SVS_SUM, WSES, R7 |
| C24 | Lesiones ocultas / asociadas | Buscar daño traqueobronquial, diafragmático, esofágico, abdominal y vascular según síntomas/imágenes, incluyendo fuga aérea persistente o neumomediastino no explicado. Herida penetrante no se considera superficial por Rx normal; valoración de otras regiones y referencia. | sospecha persistente o herida penetrante → C28 ; déficit cervical → C28 ; sin sospecha residual tras evaluación → C26 | WSES, CO, NICE |
| C25 | Reevaluación tras tratamiento | Repetir ABC, SpO2, signos vitales, perfusión, dolor, respiración, drenaje si presente y revisión de otras lesiones. Registrar signos de deterioro; el cambio clínico activa nueva valoración. | deterioro → C05 ; necesita soporte/observación → C28 ; estabilidad y evaluación completa → C27 | WSES, NICE |
| C26 | Revisión de riesgo y analgesia | Revisar toda lesión sospechada, imágenes indicadas, estabilidad sostenida sin oxígeno nuevo, ventilación y tos adecuadas, dolor controlable por vía oral, comorbilidades, edad/fragilidad, observación requerida y acceso a retorno. No alta con drenaje, sospecha no resuelta o prueba indicada pendiente. | alguna condición de riesgo → C28 ; condiciones completas → C25 | WSES, NICE, RIB, BCI |
| C27 | Decisión clínica de alta | Solo candidato de bajo riesgo tras observación indicada completa e imágenes revisadas, examen repetido, sin indicación de ingreso, dolor controlado, capacidad respiratoria adecuada, apoyo y seguimiento accesible. Médico decide tras todos los criterios. | todos los criterios y decisión → C31 ; falta algún criterio → C28 | NICE, WSES, RIB |
| C28 | Remitir y sostener atención | Coordinar red/CRUE y receptor con trauma/cirugía, sangre, imagen, monitorización y soporte ventilatorio pertinentes. Comunicar hora, estado, sospecha, intervenciones, respuesta y requerimientos. Revaluar durante espera; no alta por falta de cupo. | receptor y transporte confirmados → C29 ; espera protegida o no seguro → C30 | CO, NICE, WSES, EU |
| C29 | Entrega a receptor | Entrega efectiva con información y soporte continuado. No equivale a resolución ni aprobación de una intervención. | Fin de esta evaluación | NICE, WSES |
| C30 | Espera protegida / reanimación | Permanece bajo atención, continuar estabilización y nueva valoración según cambios, escalar coordinación. No disposición domiciliaria. | Fin de esta evaluación | NICE, WSES |
| C31 | Alta explicada | Dar instrucciones comprensibles de retorno urgente por disnea, síncope, dolor progresivo, hemoptisis, fiebre o deterioro, y seguimiento acordado. Documentar decisión. | Fin de esta evaluación | NICE, RIB, WSES |
| C32 | Fuera del ámbito | Remitir a ruta pediátrica/no traumática u obstétrica según situación y atender amenazas vitales; no extrapolar umbrales de adulto. | Fin de esta evaluación | NICE, WSES |

## Tarjetas farmacológicas y de soporte (solo documentación)

### T1 Sangrado significativo / riesgo hemorrágico
TXA IV: guía europea 2023 R23, 1 g en 10 min seguido de 1 g en 8 h, iniciar cuanto antes dentro de 3 h desde lesión.
No duplicar pauta con TCE, confirmar precedente, tiempo y presentación. NICE excepción >3h sólo hiperfibrinólisis demostrada; no activarla automáticamente. Si 100 mg/mL comprobado, 1 g =10 mL de concentrado, no volumen final. Establecer dilución, compatibilidad, bomba y renal con protocolo.
Fuentes: EU NICE PATCH R3

### T2 Hemorragia / reposición
Control hemorrágico y componentes según protocolo. NICE 1 unidad plasma:1 eritrocitos inicial, adaptar a coagulación. Guía europea plasma:eritrocitos al menos 1:2 o estrategia fibrinógeno/crioprecipitado y eritrocitos.
No mezclar estrategias como regla única; si sin sangre, soporte limitado conforme red, evitar sobrecarga y activar traslado; revisar calcio ionizado, temperatura y coagulación. No volumen universal ni receta de sangre.
Fuentes: NICE EU

### T3 Dolor respiratorio por trauma
Analgesia multimodal según estado: NICE morfina IV titulada, ketamina analgésica como segunda línea, WSES analgesia sistémica y regional seleccionada.
No trasladar dosis de SCA o abdominal, evaluar perfusión, respiración, consciencia, alerta, renal/hepática y alergia. Si paracetamol IV, no confundir listos para uso con concentrados. Dosis, dilución y bloqueo regional requieren ficha/protocolo específicos.
Fuentes: NICE WSES RIB R4 R5 R6

### T4 Profilaxis en drenaje pleural
EAST 2022 sugiere antibiótico peri-inserción en adulto (condicional); WSES 2025 no recomienda rutinario en drenaje de neumotórax cerrado, sí abierto/penetrante, retenido y cirugía.
No antibiótico universal ni continuar por toda permanencia del tubo. Fármaco/dosis/duración por riesgo, contaminación, alergia, flora y protocolo; cefazolina frecuente en estudios no constituye dosis aprobada. No demorar rescate por profilaxis.
Fuentes: ABX ABXOBS WSES

### T5 Sospecha aorta traumática
Control antiimpulso solamente tras caracterizar lesión y perfusión, con especialista; SVS 2026 grados I–II con TCE no recomienda antiimpulso, priorizar cerebro.
No esmolol/labetalol por dolor/hipertensión aislados, no iniciar en choque ni trasladar dosis de disección espontánea. Requisitos de monitorización, bomba y rescate.
Fuentes: SVS SVS_SUM AORTA R7

### T6 Hipoxemia y ventilación
Oxígeno y soporte respiratorio ajustado a perfusión y evolución. TRAUMOX2 compara objetivo SpO2 94% frente estrategia liberal inicial durante 8h; desenlace compuesto a 30 días 16,1% vs16,7%, OR1,01 IC0,75–1,37, p0,94. De 1979 aleatorizados 1508 completaron; no beneficio primario claro.
No retirar oxígeno necesario, no meta universal con TCE/choque; no iniciar presión positiva sin capacidad de detectar y tratar complicación pleural.
Fuentes: O2 WSES NICE

### T7 Reversión de anticoagulantes
Hemorragia mayor con anticoagulante: identificar fármaco, última toma, renal y necesidad de reversión. NG39 favorece PCC para antagonista vitamina K cuando indicada reversión urgente.
No plasma como sustituto para revertir antagonista vitamina K ni reversión sin sangrado activo/sospechado. DOAC exige agente específico, protocolo, tiempos y disponibilidad. No dosis automática.
Fuentes: NICE EU

### T8 Profilaxis/complicaciones de contusión
Contusión pulmonar aislada no indica antibiótico o corticoide rutinario. Si infección, contaminación o otra indicación, reevaluar separadamente.
No usar fármacos para acelerar recuperación sin indicación, no sedantes/opioides en dosis fijas sin vigilancia.
Fuentes: WSES RIB

## Criterios acumulativos de alta
estabilidad_sostenida, sin_oxigeno_nuevo, ventilacion_tos_adecuadas, dolor_controlable_oral, imagen_indicada_revisada, observacion_indicada_completa, lesiones_asociadas_descartadas_o_resueltas, sin_indicacion_ingreso, retorno_seguimiento_accesible, decision_medica.

## Barreras de seguridad y validación
| ID | Tema | Barrera | Fuentes |
|---|---|---|---|
| H01 | Población | Adulto ≥18; NG39 adulto ≥16. Embarazo/pediatría requieren adaptación; sin decisión automática. | NICE WSES |
| H02 | Fuente nacional | Guía prehospitalaria histórica, no se acreditó reemplazo nacional integral vigente; técnica histórica requiere reconciliación. | CO NICE |
| H03 | Paro / vía aérea | Atender amenazas reversibles y proteger ventilación; no esperar imagen ni activar maniobras invasivas sin equipo. | NICE WSES |
| H04 | Tensión | Diagnóstico clínico con compromiso grave; descompresión antes de imagen si inestable o respiración gravemente comprometida; no esperar signos clásicos. | NICE WSES PRE |
| H05 | Neumotórax abierto | NICE apósito oclusivo simple, WSES tres lados; vigilancia tensión y capacidad, técnica según protocolo. | NICE WSES |
| H06 | Imagen | eFAST negativo no descarta neumotórax; Rx no excluye lesión aórtica/mediastinal/pleural, TC si indicación y estable. | NICE WSES AORTA |
| H07 | Neumotórax pequeño | WSES recomendación ≤2cm vs cuerpo margen apical 3,5cm; 35mm radial axial TC en cohorte no ventilada no es equivalencia radiográfica. | WSES PTX35 PTX2022 |
| H08 | Ventilación positiva | WSES drenaje casi obligatorio; OPTICC 75 observados/67 drenados, dificultad respiratoria 38% vs25% p0,14 potencia0,38; fracaso 25% y 40% prolongado, complicación drenaje 23%. Solo selección y rescate inmediato. | OPTICC WSES |
| H09 | Hemotórax tamaño | Estable <300 mL posible vigilancia y ≥500 drenaje, 300–499 sin instrucción binaria. Inestable drenar sin volumen mínimo. | WSES EASTOLD |
| H10 | Hemorragia activa | WSES umbral >1500 mL/24h o >200 mL/h tres horas consecutivas, sin otras fuentes; fisiología prevalece, no esperar ni usar débito aislado. | WSES EASTOLD |
| H11 | Drenaje retenido | EAST 2021 recomienda condicional VATS precoz ≤4 días sobre fibrinolítico; actualización 2025 en curso. Diferenciar tubo grande inestable vs catéter pequeño seleccionado. | EASTHTX UPDATE WSES |
| H12 | Taponamiento | Choque no explicado y sospecha cardiaca: ecografía si disponible sin demorar consulta/cirugía; resultado negativo no autoriza alta. | WSES NICE |
| H13 | Resucitación | No cristaloides ilimitados; NICE hospital con sangrado prioriza sangre, UE estrategia restrictiva y alternativas; no extrapolar hipotensión permisiva a TCE/lesión medular. | NICE EU R1 R2 |
| H14 | TXA | EU R23 1g/10min+1g/8h dentro3h; no sumar pauta TCE. PATCH 1310, favorable 6m 53,7% vs53,5% RR1,00 IC0,90–1,12; mortalidad 28d secundaria RR0,79 IC0,63–0,99. No prometer recuperación funcional. | EU PATCH NICE R3 |
| H15 | Antibiótico | EAST 2022 OR empiema0,47 IC0,25–0,86; penetrante OR0,25 IC0,10–0,59, cerrado IC0,06–1,12 cruza1; WSES no rutina cerrado. AAST 2019 observacional sin beneficio significativo. Reconciliar protocolo. | ABX ABXOBS WSES |
| H16 | Contusión pulmonar | Compromiso puede diferirse; soporte, analgesia, evitar sobrecarga tras perfusión, no antibiótico/corticoide rutinario. | WSES O2 RIB |
| H17 | Fracturas costales | WSES 48–72 h si selección y estabilidad, si contraindicación temprana 3–7 días. No cirugía en IPS sin equipo ni plazo para retrasar traslado. | WSES RIB CWIS |
| H18 | Lesión cardiaca cerrada | ECG y troponina I juntos; momento ideal no definido. ECG nuevo/troponina elevada monitor, eco si choque/arritmia persistente. No tratar como SCA automáticamente. | BCI |
| H19 | Aorta 2026 | SVS I–II no operatorio con vigilancia diferenciada; III estable diferido >24h, III inestable por aorta urgente <24h o emergente, IV emergente. TCE I–II prioriza perfusión cerebral. Sin antiimpulso automático. | SVS SVS_SUM AORTA |
| H20 | Lesiones ocultas | Neumomediastino/fuga persistente requiere evaluar vía aérea, esófago, diafragma; lesión penetrante no descartada por Rx normal. | WSES NICE |
| H21 | Disposición | Sin alta por falta de recurso o cupo; observación completa, evaluación de otras lesiones, no requerimiento ingreso, decisión y retorno. | NICE WSES |
| H22 | Fármacos | Dosis de TXA contrastada pero no activada; ninguna pauta IV o sedación extrapolada por nombre, validar preparado, contraindicaciones y recursos. | R3 R4 R5 R6 R7 R8 NICE |
| H23 | Oxígeno | TRAUMOX2 en centros avanzados sin diferencia primaria a 30 días; no demostrar equivalencia ni justificar hipoxemia; no objetivo fijo en TCE/choque. | O2 WSES |

## Fuentes primarias y alcance

- **CO: MinSalud Guías médicas de atención prehospitalaria, trauma de tórax pp170–171**. https://www.minsalud.gov.co/Documentos%20y%20Publicaciones/Guias%20Medicas%20de%20Atencion%20Prehospitalaria.pdf#page=170 — Documento histórico: valoración, reconocimiento de amenazas y remisión. Texto indexado; descarga anterior 429. No convertir técnica antigua en norma actual.

- **NICE: NG39 Major trauma 2016, PDF 2025 §§1.1–1.5,1.7**. https://www.nice.org.uk/guidance/ng39/resources/major-trauma-assessment-and-initial-management-pdf-1837400761285 — PDF leído SHA256 738e6876d53d5559ae13c4c4fa186f45b98a7ee3a30eecbeacc93fdbfeccd246. Diferencia inestabilidad, imagen, sangre y TXA.

- **WSES: WSES-AAST Thoracic trauma 2025, secciones diagnóstico, pleura, pared, pulmón y cardiovascular**. https://pmc.ncbi.nlm.nih.gov/articles/PMC12522690/ — Recomendaciones y texto ampliado consultados; no son protocolo universal.

- **EU: Guía europea hemorragia/coagulopatía trauma sexta edición 2023 recomendaciones 13,23,25**. https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/ — Resucitación, control de hemorragia y TXA.

- **PATCH: PATCH-Trauma 2023 PMID37314244**. https://pubmed.ncbi.nlm.nih.gov/37314244/ — Ensayo avanzado: desenlace funcional neutral, diferencia mortalidad temprana secundaria.

- **PTX35: Cohorte 35 mm, 2019 PMID30629009**. https://pubmed.ncbi.nlm.nih.gov/30629009/ — TC axial; excluyó ventilación mecánica, hemotórax, drenaje previo.

- **PTX2022: Implementación regla 35mm, 2022 PMID35125448**. https://pubmed.ncbi.nlm.nih.gov/35125448/ — Cohorte 266 seleccionados, no extrapolar a hemoneumotórax.

- **OPTICC: OPTICC 2021 PMID33641940**. https://pubmed.ncbi.nlm.nih.gov/33641940/ — 142 aleatorizados, estudio con potencia baja. Observación vigilada en ventilación breve solo si rescate inmediato.

- **EASTHTX: EAST hemotórax 2021 PMID33487403 DOI10.1016/j.amjsurg.2020.11.032**. https://pubmed.ncbi.nlm.nih.gov/33487403/ — Drenaje percutáneo condicional estable y VATS precoz para retenido.

- **UPDATE: EAST actualización de hemotórax en elaboración 2025**. https://www.east.org/education-resources/practice-management-guidelines/details/139/management-of-simple-and-retained-hemothorax-a-practice-management-guideline — Proyecto, no guía final; 2021 sigue referencia contrastada.

- **EASTOLD: EAST hemotórax/neumotórax oculto 2011**. https://www.east.org/education-resources/practice-management-guidelines/details/hemothorax-and-occult-pneumothorax%2C-management-of — Prioridad fisiología sobre débito; evidencia antigua, VATS y observación.

- **ABX: EAST antibiótico de toracostomía 2022 PMID36312819**. https://pubmed.ncbi.nlm.nih.gov/36312819/ — Recomendación condicional peri-inserción, heterogeneidad, beneficio empiema no neumonía/mortalidad.

- **ABXOBS: AAST estudio prospectivo 2019 PMID31799417**. https://pubmed.ncbi.nlm.nih.gov/31799417/ — 1887 pacientes/23 centros, sin asociación significativa de profilaxis con reducción de infección.

- **RIB: WSES/CWIS fijación costal 2024**. https://pmc.ncbi.nlm.nih.gov/articles/PMC11487890/ — Selección quirúrgica, momento oportuno, analgesia y respiración.

- **CWIS: CWIS guía fijación costal 2025**. https://pmc.ncbi.nlm.nih.gov/articles/PMC12893141/ — Preferencia intervención temprana en seleccionados; no intervención local automática.

- **BCI: EAST lesión cardiaca cerrada 2012**. https://www.east.org/education-resources/practice-management-guidelines/details/blunt-cardiac-injury%2C-screening-for — ECG y troponina I; temporalidad óptima no establecida; eco si choque o arritmia persistente.

- **AORTA: EAST trauma aórtico cerrado 2015**. https://www.east.org/education-resources/practice-management-guidelines/details/blunt-aortic-injury-evaluation-and-management-of — TC con contraste para diagnóstico.

- **SVS: SVS actualización 2026 PMID41874481**. https://pubmed.ncbi.nlm.nih.gov/41874481/ — Actualización de selección, reparación, vigilancia y lesiones concomitantes.

- **SVS_SUM: SVS comunicado oficial 24/03/2026**. https://vascular.org/news-advocacy/articles-press-releases/society-vascular-surgery-releases-clinical-practice-guideline — Resumen oficial por grados, TCE y tiempo de reparación; no sustituye texto íntegro.

- **O2: TRAUMOX2 ensayo, PMID39657224**. https://pubmed.ncbi.nlm.nih.gov/39657224/ — Estrategias de oxígeno, sin beneficio primario claro de una sobre otra; no negar O2 a hipoxemia.

- **PRE: Guía prehospitalaria lesiones torácicas graves 2024**. https://pmc.ncbi.nlm.nih.gov/articles/PMC11458653/ — Examen diagnóstico, indicaciones descompresión y recursos.

## Documentos privados relacionados (no autorizan dosis)
- R1: craneo-cara-candidato-matriz-v1.json; blob feb95c9543050877ed8372cbf435a482b00081b7.
- R2: cuello-columna-candidato-matriz-v1.json; blob fc38ccfe2f3a1b5c4d684efc5ebbc9fd96f4eb86.
- R3: vademecum-productos-acido-tranexamico.json; blob 7b53f83527abbd9529c09d679c3f0141ca7552b2.
- R4: vademecum-morfina-iv-colombia.json; blob c39b0603514d6a3f0b41f2c1dcbbea05cd9e972f.
- R5: vademecum-fentanilo-iv-colombia.json; blob b86362071e792f747788345b77153752c4929902.
- R6: vademecum-acetaminofen-iv-colombia.json; blob cacf920cae6b3b2021d783fedefe9253f103b976.
- R7: vademecum-esmolol-conciliacion.json; blob 9ac46d49550bbda8ed81fbf7ca489bab9a473fda.
- R8: vademecum-productos-gluconato-calcio.json; blob fdd9e567fd2d367554500ff2e3fb3eeac11138cb.

## Validación clínica y recursos
Pendientes: validar todas las barreras, criterios de observación/alta, competencia y materiales de drenaje, equipo de vía aérea y rescate, hemoterapia, imagen, vigilancia y referencia. Los medicamentos deben tener preparado verificado y pauta específica que corresponda a indicación. Sin nuevas cuentas CUM ni aprobación; pruebas sintéticas no acreditan resultados en pacientes.
