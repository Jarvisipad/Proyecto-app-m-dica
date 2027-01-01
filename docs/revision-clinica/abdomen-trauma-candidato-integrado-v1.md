# Trauma de abdomen — candidato documental para adulto v1
Revisión 01/01/2027 Colombia. Borrador privado no aprobado; no modifica motor ni activa dosis. Identidad Urgencias / Trauma / Abdomen, distinta del dolor abdominal no traumático. No utilizar como prescripción ni sustituir validación profesional o capacidad de referencia.

## Mapa de decisiones propuesto
| Nodo | Decisión / acción | Conducta | Salidas | Fuentes |
|---|---|---|---|---|
| C01 | Ámbito | Adulto ≥18 años con sospecha de trauma abdominal cerrado o penetrante. Registrar hora, estabilidad, antecedentes, anticoagulantes y capacidades. Embarazo/pediatría y dolor abdominal no traumático requieren adaptación o ruta propia; atender amenazas vitales. | adulto con trauma → C02 ; fuera de alcance → C34 | CO, NICE, BOWEL, R4 |
| C02 | Valoración primaria | Control de hemorragia externa crítica, vía aérea protegida, ventilación, circulación, Glasgow y exposición con prevención de hipotermia. Valorar tórax, pelvis, abdomen y retroperitoneo; repetir signos vitales y perfusión. | sin pulso o amenaza vital respiratoria → C03 ; inestable o respuesta transitoria → C04 ; peritonitis o signos quirúrgicos → C07 ; lesión abierta o penetrante → C08 ; estable cerrado → C09 | CO, NICE, EU, R1, R3 |
| C03 | Amenazas extraabdominales | Activar reanimación y rutas de paro/trauma torácico según situación, tratar hipoxia y causas obstructivas o hemorrágicas simultáneamente. Guardar protección cervical y remitir con soporte; no usar ruta abdominal como sustituto de reanimación. | circulación recuperada o ventilación asegurada → C04 ; reanimación en curso o soporte no disponible → C30 | NICE, EU, R1, R3 |
| C04 | Inestabilidad / respuesta transitoria | Evaluar presión, tendencia, pulso, relleno, conciencia, diuresis, lactato y respuesta. No declarar estable por una presión normal tras intervención temporal. Activar hemorragia mayor, acceso IV/IO, calentamiento, sangre y referencia quirúrgica en paralelo. | eFAST disponible sin retraso → C05 ; no disponible o amenaza quirúrgica evidente → C07 ; choque sin fuente definida → C06 | NICE, EU, LIVER, SPLEEN |
| C05 | eFAST en inestable | Buscar líquido libre abdominal, pericardio y pleura según operador. Si positivo con choque, alta sospecha de hemorragia y control urgente. Si negativo/indeterminado no excluye lesión visceral ni retroperitoneal. No llevar a TC si compromete reanimación o control de foco. | positivo abdominal → C07 ; negativo/indeterminado → C06 ; lesión torácica dominante → C03 | ACR, NICE, BOWEL |
| C06 | Choque sin origen confirmado | Revisar tórax/pelvis, pérdidas externas, abdomen y otras causas. Repetir evaluación y eFAST si aporta sin retrasar. No esperar caída de hemoglobina ni repetir imagen hasta que aparezca líquido. Priorizar control definitivo y traslado. | sospecha abdominal o persiste inestabilidad → C07 ; otra causa predominante atendida → C30 | NICE, EU, ACR, R1 |
| C07 | Indicación quirúrgica urgente | Peritonitis, deterioro, sangrado intraabdominal con choque, lesión intestinal claramente perforada u otros hallazgos que requieren cirugía. Ayuno, soporte, analgesia segura, antibiótico según indicación; coordinar cirugía inmediata. No esperar TC ni observación de horas si signos quirúrgicos. | reanimación y control de foco → C28 | BOWEL, PEN, LIVER, EU, ABX |
| C08 | Trauma abierto / penetrante | No explorar a ciegas ni retirar objeto enclavado. Proteger vísceras exteriorizadas con material estéril húmedo no compresivo sin reintroducirlas; no retrasar traslado. Valorar herida, contaminación, tétanos y lesiones internas, aun si apariencia externa mínima. | evisceración, peritonitis, sangrado o inestabilidad → C07 ; estable sin signos quirúrgicos → C12 ; revisión de vacuna sin demorar remisión → C31 | CO, PEN, BOWEL, TET, PAI |
| C09 | Historia y examen en estable | Explorar abdomen, flancos, espalda, pelvis y tórax inferior; dolor, defensa, distensión, equimosis de cinturón, hematuria y evolución. Documentar examen fiable o interferido por TCE, intoxicación, sedación, dolor distractor. | examen no fiable o riesgo relevante → C10 ; dolor/lesión sospechada → C10 ; riesgo mínimo y examen fiable → C26 ; deterioro o peritonitis → C07 ; sospecha renal incluso sin hematuria → C32 | BOWEL, ACR, RENAL |
| C10 | Pruebas y evaluación seriada | Hemograma inicial y seriado según riesgo, función renal, electrolitos, lactato/base déficit, coagulación, grupo y reserva si hemorragia posible; orina y lipasa si indicación. Hb inicial normal no descarta sangrado. eFAST complementa, no descarta intestino, retroperitoneo o lesión sólida. | estable y TC indicada disponible → C11 ; imagen indicada no disponible o examen no fiable sin recurso → C30 ; deterioro → C04 | NICE, EU, BOWEL, RENAL, PAN |
| C11 | TC contrastada estable | TC abdominopélvica con contraste IV, interpretación experta; incluir tórax/otras regiones según mecanismo y evaluación, fases arterial o excretora si indicación. No exigir contraste oral rutinario que retrase diagnóstico. Si múltiples hallazgos, valorar todos en paralelo y priorizar amenaza vital, no una sola rama. No considerar TC sin contraste equivalente. | signos específicos de lesión intestinal → C13 ; hallazgos equívocos o riesgo intestinal → C14 ; hígado → C16 ; bazo → C17 ; renal/urinario → C19 ; duodeno/páncreas/biliar → C21 ; vascular/diafragma/lesiones múltiples → C22 ; sin lesión y bajo riesgo → C26 ; deterioro → C04 | ACR, NICE, BOWEL, RENAL |
| C12 | Penetrante estable: evaluación especializada | Incluso sin peritonitis, examen fiable y estabilidad sostenida no excluyen lesión interna. TC con contraste y valoración quirúrgica; si sospecha diafragmática o violación peritoneal, evaluación especializada. No NOM en centro sin rescate inmediato. | peritonitis o deterioro → C07 ; hallazgo específico → C13 ; sin indicación inmediata pero sospecha persiste → C15 ; imagen o cirugía no accesible → C30 | PEN, BOWEL, DIA |
| C13 | Víscera hueca: hallazgos específicos | Aire extraluminal no explicado, defecto de pared, extravasación de contraste enteral u otros signos específicos requieren evaluación quirúrgica pronta. Contusión aislada o líquido libre sin lesión sólida son hallazgos de apoyo, no mandato quirúrgico aislado. | sospecha fuerte o confirmación → C07 | BOWEL |
| C14 | TC equívoca / sospecha intestinal | Ingreso observado con examen repetido por clínicos experimentados; WSES sugiere repetir TC tras 6h si equívoca. No esperar ese intervalo si deterioro/peritonismo. Equimosis por cinturón requiere TC; WSES aconseja vigilancia incluso si negativa, cohorte 2022 identifica subgrupo muy bajo riesgo tras TC completamente negativa. | peritonitis o deterioro → C07 ; requiere vigilancia/reimagen → C15 ; sin recursos → C30 | BOWEL, BELT, ACR |
| C15 | Observación especializada / NOM selectivo | En trauma penetrante compensado seleccionado, WSES exige al menos 48h de exámenes seriados consistentes, constantes y tendencias de laboratorio. EAST 2010 admite alta de muchos seleccionados tras 24h, con examen fiable y dolor mínimo. No elegir el plazo menor ni comenzar NOM en IPS sin cirugía, sangre o vigilancia. | deterioro → C07 ; estable durante evaluación especializada → C24 ; no puede garantizar rescate → C30 | BOWEL, PEN, LIVER, SPLEEN |
| C16 | Lesión hepática | En estabilidad y sin lesión que exija cirugía, WSES favorece NOM incluso en grado alto dentro de sistema capaz. Extravasación arterial estable puede llevar a embolización. Respuesta transitoria moderada/grave sólo excepcional con recursos inmediatos. No tratamiento conservador por ausencia de servicio quirúrgico. | inestable o peritonitis → C07 ; sangrado arterial/lesión importante → C22 ; estable sin otro foco → C24 | LIVER, EU |
| C17 | Lesión esplénica | Estable con grado caracterizado: manejo preservador en unidad con cirugía/transfusión/rescate. Consenso WSES 2022 favorece embolización si extravasación arterial y estable, selección por grado/riesgo. SPLASH compara embolización preventiva con vigilancia de rescate en sistema avanzado. | inestable → C07 ; sangrado o grado alto → C22 ; estable y manejo especializado → C18 | SPLEEN, SPL22, SPLASH |
| C18 | Seguimiento esplénico especializado | Consenso 2022 propone ingreso 1 día grado I–II y 3 días grado III–V según estabilidad Hb/Hto y seguimiento. En grado ≥III, CEUS/TC a 48–72h para complicaciones vasculares; no automáticamente para grado bajo. Evaluar riesgo trombótico/hemorrágico y función esplénica. | deterioro → C07 ; requiere vigilancia → C24 ; evaluación de función esplénica y prevención → C31 | SPL22, VAX, BSH |
| C19 | Sospecha renal / ureteral | Hematuria visible o microscópica con hipotensión, mecanismo relevante o signos de flanco justifican imagen contrastada en estable. Hematuria ausente no descarta lesión. Fase excretora tardía si sospecha vía urinaria, monitorizar diuresis, renal y Hb. | inestable → C07 ; lesión renal confirmada o extravasación → C22 ; sospecha vejiga/uretra → C20 ; permanece sospecha no resuelta → C24 | RENAL, EAU, EAU26, EASTREN, ACR |
| C20 | Vejiga / uretra | Hematuria visible con fractura pelvis o sospecha vesical requiere cistografía retrógrada en estable, no sustituida por fase excretora pasiva. Sangre meatal, dificultad miccional o signos perineales: sospechar uretra, evitar sondaje uretral ciego y solicitar valoración/uretrografía según protocolo. | inestabilidad → C07 ; necesita evaluación urológica → C22 | RENAL, EAU |
| C21 | Duodeno, páncreas y vía biliar | TC temprana y enzimas normales pueden ser insuficientes. Si estable con sospecha persistente o TC dudosa, valorar TC repetida 12–24h desde lesión y enzimas seriadas; evaluación de conducto por RM especializada/CPRE si procede. No esperar estudios si deterioro. | deterioro o peritonitis → C07 ; estudio avanzado y consulta → C22 | PAN, BOWEL |
| C22 | Vascular, diafragma o lesión múltiple | Sospecha arterial activa, lesión diafragmática, órgano sólido significativo, uretra/vejiga/páncreas requieren cirugía/imagen/intervencionismo pertinentes. EAST prefiere evaluación laparoscópica sobre TC en población toracoabdominal penetrante seleccionada; no descartar por TC aislada. | inestabilidad o signos quirúrgicos → C07 ; estable requiere centro resolutivo → C28 | DIA, LIVER, SPLEEN, RENAL, EAU, PAN |
| C23 | Infección intraabdominal establecida | Si peritonitis infecciosa, contaminación tardía o sepsis, antibiótico terapéutico temprano según riesgo, cultivos si no retrasan tratamiento y control definitivo de foco. Diferenciar profilaxis breve preoperatoria frente tratamiento y reevaluar resistencia/órgano. | revisión quirúrgica/control de foco → C28 | ABX, SIS, IAI, STOP, DUR |
| C24 | Capacidad para NOM y seguimiento | Exigir centro con especialistas, monitorización, examen y laboratorio seriados, diagnóstico contrastado, disponibilidad inmediata de cirugía, sangre y rescate/intervencionismo según lesión. WSES hígado admite consideración limitada en recursos escasos sólo estable sin lesión asociada y evaluaciones seriadas negativas; no abre NOM de lesión significativa no caracterizada. | signos de fracaso → C07 ; infección o peritonitis → C23 ; requiere continuar manejo especializado → C28 ; faltan recursos → C30 | LIVER, SPLEEN, SPL22, RENAL, BOWEL |
| C25 | Reevaluación tras observación de bajo riesgo | Repetir estado hemodinámico, abdomen, tolerancia clínica y estudios indicados. Dolor nuevo, defensa, vómitos, fiebre, caída Hb, síncope, oliguria o deterioro obliga reevaluación. No alta por una Hb o FAST normal. | deterioro → C04 ; riesgo residual o hallazgo → C30 ; todos los criterios clínicos satisfechos → C27 | BOWEL, ACR, NICE |
| C26 | Bajo riesgo demostrado | Sólo trauma cerrado menor, examen fiable repetido, estabilidad sostenida, sin signos de lesión asociada ni indicación quirúrgica, estudios cuando indicados completos. Si mecanismo de alto riesgo, marca cinturón o estudio equívoco, no usar esta rama sin observación/evaluación adecuada. | riesgo o examen no fiable → C10 ; clínica sugiere lesión → C14 ; sin riesgo residual → C25 | BOWEL, BELT, ACR |
| C27 | Decisión de alta | Requiere todos los criterios acumulativos, observación adecuada, sin indicación de ingreso/remisión, capacidad retorno y decisión documentada. No usar tras lesión interna confirmada, inestabilidad, penetrante, peritonitis o riesgo no aclarado. | todos los criterios y decisión → C33 ; alguno falta → C30 | BOWEL, PEN, NICE |
| C28 | Interconsulta y traslado | Contactar red/CRUE y destino con cirugía/trauma y otros servicios según órgano, banco sangre, TC y monitorización. Enviar hora, mecanismo general, signos, tendencias, exploración, intervenciones, respuesta, imágenes, alergias, dosis y tiempos ya administrados. | receptor y transporte confirmados → C29 ; en espera o traslado no seguro → C30 | CO, NICE, EU, BOWEL |
| C29 | Entrega asistencial | Transferencia al equipo receptor con continuidad de soporte, confirmación de información y pendientes. No equivale a resolución clínica. | Fin de esta evaluación | NICE, CO |
| C30 | Espera protegida / escalamiento | Continuar vigilancia y reanimación si precisa; no alta por falta de cupo o equipo. Activar/actualizar referencia urgente. Deterioro exige nueva evaluación. | Fin de esta evaluación | CO, NICE, EU |
| C31 | Revisión de prevención | Lesión con puerta de entrada: revisar antitetánica según antecedente y herida; tras esplenectomía o hipoesplenia, plan de inmunización, educación sobre fiebre y seguimiento. No extrapolar calendario de otro país. | necesita intervención especializada → C28 ; si no cambia indicación de traslado → C28 | PAI, TET, SPL22, VAX, BSH |
| C32 | Sospecha renal sin hematuria | Cuando mecanismo o exploración sugieren lesión significativa, no descartar por ausencia de sangre urinaria. En estable, imagen indicada ajustada a sospecha y consulta. | estudios o consulta requeridos → C19 | RENAL, EAU, ACR |
| C33 | Alta explicada | Entregar alarma por dolor creciente, distensión, fiebre, vómitos, sangre en orina/heces, síncope, disnea u oliguria; consignar seguimiento y acceso rápido a reevaluación. | Fin de esta evaluación | BOWEL, NICE |
| C34 | Fuera de alcance | Atender amenazas vitales y derivar a ruta apropiada para menor, gestación, trauma no abdominal o patología no traumática; no extrapolar dosis, imagen o criterios de adultos. | Fin de esta evaluación | NICE, ACR |

## Tarjetas farmacológicas y soporte (documentales)

### T1 Trauma hemorrágico significativo
TXA IV 1 g en 10 min, luego 1 g en 8 h; EU 2023 R23, inicio cuanto antes dentro de 3 h desde lesión.
No duplicar pauta de TCE/tórax, verificar hora y dosis previa. Si concentración comprobada 100 mg/mL, 1 g corresponde a 10 mL de concentrado, no volumen final. Dilución, vía y bomba según preparado. No aplicar >3h sin decisión experta por hiperfibrinólisis.
Fuentes: EU NICE PATCH R5

### T2 Hemorragia mayor
Estrategia de control de foco y reposición, NICE plasma:eritrocitos 1:1 inicialmente; EU plasma:eritrocitos ≥1:2 o fibrinógeno/crioprecipitado y eritrocitos.
No mezclar esquemas ni fijar volumen universal. Evaluar Ca ionizado, temperatura, coagulación, perfusión, TCE/medular, acceso a sangre y traslado; no perseguir presión permisiva en TCE dominante.
Fuentes: NICE EU R1 R2 R3

### T3 Profilaxis perioperatoria penetrante
EAST 2012: dosis preoperatoria única de cobertura aerobia/anaerobia; si lesión víscera hueca, profilaxis no más de 24h; si no, no continuar. ERATIC 2025 no profilaxis rutinaria en cerrado salvo sospecha o confirmación de lesión de víscera hueca.
No equivale a tratamiento de infección, no retrasar control de foco. Fármaco/pauta por protocolo local, alergia, contaminación, peso y renal; no multiplicar dosis por shock sin validación farmacológica.
Fuentes: ABX SIS ERATIC AASTAB

### T4 Infección intraabdominal comunitaria establecida, contraste
WSES 2021 rutas cIAI con función renal normal incluyen ceftriaxona 2 g IV cada 24 h + metronidazol 500 mg IV cada 8 h; alternativa cefotaxima 2 g IV cada 8 h + metronidazol 500 mg IV cada 8 h.
No extrapolar como profilaxis de todo trauma, ni sepsis de alto riesgo/MDR. Validar origen, resistencia local, alergia, renal/hepática, preparado/diluyente/infusión y control de foco; metronidazol sin ficha local conciliada en esta rama. No mezclar ceftriaxona con soluciones de calcio.
Fuentes: IAI SIS DUR R6

### T5 Infección grave o riesgo de resistencia
WSES 2021 considera piperacilina/tazobactam 6 g/0,75 g carga seguida de 4 g/0,5 g IV cada 6 h o infusión continua 16 g/2 g al día en escenarios seleccionados; meropenem 1 g IV cada 8 h en ciertos escenarios de choque séptico con riesgo ESBL.
Estos son contrastes de rutas cIAI, no opción automática ni carga que corresponda a vial estándar. Ajustar renal, cultivos y microbiología; no sumar antibióticos por falta de respuesta sin reconsiderar foco. Verificar preparación y estabilidad antes de prescripción.
Fuentes: IAI SIS R7 R8

### T6 Duración de tratamiento de infección
EAST 2023 favorece ≤4 días tras control definitivo; STOP-IT comparó 4±1 días con curso de duración dependiente de respuesta.
No iniciar conteo desde traumatismo sin control de foco. Revalorar si persiste sepsis; no suspender por calendario si foco sin control o situación especial.
Fuentes: DUR STOP SIS

### T7 Analgesia
NICE NG39 morfina IV titulada primera línea, ketamina analgésica segunda. No retrasar examen seriado ni soporte.
No trasladar dosis de abdomen no traumático/SCA. Verificar estado respiratorio, presión, renal/hepática, preparación, monitor y rescate. Evitar AINE con hemorragia/lesión renal.
Fuentes: NICE R9 R4

### T8 Prevención tétanos
CDC 2026: si indicada TIG 250 UI IM; vacuna según antecedentes/herida. PAI 2016 documentó 250 UI y 500 UI en alto riesgo/quemaduras, discrepancia histórica.
No antibiótico para prevenir tétanos ni TIG automática. Revisar esquema vigente Colombia, inmunodeficiencia, dosis previas, preparados y sitios separados cuando corresponda.
Fuentes: TET PAI R2

### T9 Prevención tromboembólica esplénica
WSES 2022 sugiere HBPM dentro24h de ingreso en grados I–II y 48–72h grados III–V sin complicaciones.
No reloj obligatorio. Confirmar hemostasia, lesiones asociadas, procedimientos, riesgo renal/peso/plaquetas e HIT, concentración y pauta institucional. No anticoagulación terapéutica por analogía.
Fuentes: SPL22 R10

### T10 Prevención tras pérdida esplénica
Plan de inmunización y educación tras esplenectomía o función disminuida. EAST 2022 y WSES 2022 sugieren no vacuna rutinaria postembolización si función conservada; WSES individualiza posible pérdida ≥50%; BSH 2024 reconoce riesgo de hipoesplenia incluso tras embolización.
No esquema único para todos, no afirmar disponibilidad ni trasladar calendario extranjero; confirmar función, vacunas previas, protocolo nacional y seguimiento.
Fuentes: VAX SPL22 BSH

## Criterios acumulativos de alta
trauma_cerrado_bajo_riesgo, estabilidad_sostenida, examen_fiable_repetido, sin_peritonismo, dolor_controlado, estudios_indicados_revisados, observacion_adecuada, sin_lesion_o_indicacion_ingreso_remision, retorno_y_seguimiento_accesibles, decision_medica.

## Hallazgos y discrepancias para validación
| ID | Tema | Barrera | Fuentes |
|---|---|---|---|
| H01 | Identidad/población | Urgencias/Trauma/Abdomen adulto ≥18, no dolor abdominal no traumático ni embarazo/menores sin adaptación. | NICE R4 |
| H02 | Fuente Colombia | Guía prehospitalaria histórica pp176–179 indexada, no se verificó actualización nacional integral; no trasladar técnicas antiguas. | CO |
| H03 | Inestabilidad | Respuesta transitoria no equivale estable; reconocer choque aunque Hb basal normal, reanimación/control de fuente antepuestos a TC. | NICE EU LIVER |
| H04 | FAST negativo | No descarta hemorragia retroperitoneal ni lesión intestinal/sólida; no usar para alta o retrasar control. | ACR BOWEL RENAL |
| H05 | Herida penetrante | No explorar a ciegas ni reintroducir vísceras; proteger y remitir. NOM sólo centro con capacidad y selección, sin alta rural. | CO PEN BOWEL |
| H06 | TC | Contraste IV en estable indicado, fases específicas; contraste oral rutinario puede retrasar, no TC sin contraste equivalente. | ACR BOWEL RENAL |
| H07 | Víscera hueca | Signos específicos requieren valoración quirúrgica urgente; líquido libre sin lesión sólida o alteraciones sutiles orientan evaluación conjunta. | BOWEL |
| H08 | Reimagen | WSES TC equívoca intestinal tras6h en estable; si deteriora, no esperar. Lesiones intestinales omitidas inicialmente hasta20% según evidencia citada por guía. | BOWEL |
| H09 | Cinturón/TC negativa | WSES indica ingreso/examen seriado si marca y TC negativa; cohorte Delaplain 754, 69 lesiones víscera hueca, 1 con TC clasificada negativa (0,1% total). No convertir en alta automática. | BOWEL BELT |
| H10 | Observación penetrante | EAST 2010 mayoría seleccionada tras24h vs WSES 2022 NOM al menos48h con especialistas/constantes/marcadores; no usar menor plazo sin validación y recursos. | PEN BOWEL |
| H11 | Hígado | NOM estable grado variable requiere diagnóstico, vigilancia/rescate; respuesta transitoria moderada/grave sólo excepcional con todos recursos. Matiz rural WSES sólo evaluaciones seriadas negativas sin lesión asociada. | LIVER |
| H12 | Bazo | Consenso 2022 ingreso1/3 días por grados I–II/III–V, no alta por reloj. CEUS/TC48–72h grado≥III; embolización según selección. SPLASH 140 aleatorizados, 133 retenidos; viabilidad ≥50% a mes1 98,2% vs93,3%, p0,37; rescate embolización 1,5% vs29,2%, no prueba equivalencia ni justifica observación sin rescate. | SPLEEN SPL22 SPLASH |
| H13 | Riñón | Hematuria ausente no descarta. WSES fase tardía y TC en sospecha, EAU2026 texto reestructurado; EAST2023 sin recomendación AE vs observación estable con sangrado, ni seguimiento TC rutinario vs síntomas alto grado. | RENAL EAU EAU26 EASTREN |
| H14 | Vejiga/uretra | Cistografía retrógrada si sospecha; fase excretora pasiva no equivalente. Evitar sondaje ciego sospecha uretral, consultar. | RENAL EAU |
| H15 | Páncreas | Si TC negativa/equívoca o dolor/enzimas persistentes, repetir 12–24h desde lesión en estable, no retrasar intervención urgente. | PAN |
| H16 | Diafragma | EAST laparoscopia condicional frente TC en población penetrante seleccionada, certeza baja; no alta por estudio inicial negativo si alta sospecha. | DIA |
| H17 | TXA | EU 1g/10min+1g/8h dentro3h; no duplicar TCE u otra ruta. PATCH favorable6m RR1,00 IC0,90–1,12; no prometer desenlace funcional. | EU PATCH R5 |
| H18 | Hemoterapia | NICE 1:1 inicial vs EU ≥1:2 o estrategia fibrinógeno/eritrocitos; adaptar a sangrado, coagulación, lesión cerebral y recursos. | NICE EU R1 R2 R3 |
| H19 | Antibiótico profilaxis | Dosis perioperatoria, no más de24h cuando víscera hueca lesionada, no continuar si no; infección establecida distinta. AAST 2024 destaca perforación operada dentro12h; no extrapolar a foco tardío. ERATIC 2025 no profilaxis rutinaria en trauma cerrado sin sospecha de víscera hueca. No ajustar dosis por shock sin protocolo validado. | ABX SIS ERATIC AASTAB |
| H20 | Tratamiento infección | Ceftriaxona+metronidazol y alternativas de rutas cIAI 2021 son contraste, no terapia universal de trauma o choque/MDR. Revisar locales y preparados; nueva conciliación metronidazol pendiente. | IAI SIS R6 R7 R8 |
| H21 | Duración | EAST 2023 ≤4d tras control definitivo, STOP-IT 4±1d tras control adecuado; persistencia o foco no controlado requiere reevaluación. | DUR STOP SIS |
| H22 | Tétanos | CDC 2026 TIG250UI IM si indicación y PAI histórico 250/500 alto riesgo, validar nacional; no antibiótico para tétanos. | TET PAI R2 |
| H23 | Prevención trombótica/inmune | HBPM tiempos por gravedad sólo tras hemostasia, no orden automática. WSES/EAST no vacuna rutinaria postembolización, pérdida función ≥50% evaluar, BSH incluye posible hipoesplenia. | SPL22 VAX BSH R10 |
| H24 | Alta y capacidad | 10 criterios acumulativos, bajo riesgo cerrado, examen fiable e imagen indicada evaluada, no lesión confirmada o recursos ausentes. No alta por falta de cupo. | NICE BOWEL PEN ACR |

## Fuentes y alcance

- **CO: MinSalud Guías médicas atención prehospitalaria, trauma abdominal pp176–179**. https://www.minsalud.gov.co/Documentos%20y%20Publicaciones/Guias%20Medicas%20de%20Atencion%20Prehospitalaria.pdf#page=176 — Documento histórico indexado, descarga previa 429; protección de vísceras y valoración. No acreditar como protocolo actualizado.

- **NICE: NICE NG39 2016 PDF 2025 §§1.1–1.5,1.7**. https://www.nice.org.uk/guidance/ng39/resources/major-trauma-assessment-and-initial-management-pdf-1837400761285 — PDF previamente leído SHA256 738e6876d53d5559ae13c4c4fa186f45b98a7ee3a30eecbeacc93fdbfeccd246. Resucitación, imagen y analgesia.

- **EU: Guía europea trauma hemorrágico 2023 sexta edición R13,23,25**. https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/ — Hemorragia y reperfusión; TXA temprano y estrategias de hemoterapia.

- **ACR: ACR Major Blunt Trauma revisión 2025 variantes 1,2,5,6**. https://acsearch.acr.org/list/TopicNarrativePdf?topicId=270 — TC contraste y fases seleccionadas; ecografía insuficiente para exclusión.

- **BOWEL: WSES lesión intestinal 2022, recomendaciones y tabla 6**. https://pmc.ncbi.nlm.nih.gov/articles/PMC8896237/ — Sospecha mesentérica, TC equívoca, repetición, signos de alarma, observación especializada.

- **BELT: Delaplain y cols., JAMA Surg 2022 PMID35830194**. https://pubmed.ncbi.nlm.nih.gov/35830194/ — Cohorte prospectiva 9 centros nivel I; no elimina necesidad de juicio ni capacidad local.

- **PEN: EAST selección manejo no operatorio de trauma abdominal penetrante 2010**. https://www.east.org/education-resources/practice-management-guidelines/details/penetrating-abdominal-trauma%2C-selective-non-operative-management-of — Selección, examen fiable, evaluación seriada, recursos; discrepancia duración con WSES 2022.

- **LIVER: WSES trauma hepático 2020**. https://pmc.ncbi.nlm.nih.gov/articles/PMC7106618/ — Estabilidad y recursos determinan manejo, seguimiento clínico y complicaciones.

- **SPLEEN: WSES esplénico 2017**. https://pmc.ncbi.nlm.nih.gov/articles/PMC5562999/ — Estabilidad, lesión asociada y capacidad para tratamiento no operatorio.

- **SPL22: WSES consenso seguimiento esplénico 2022**. https://pmc.ncbi.nlm.nih.gov/articles/PMC9560023/ — Seguimiento por grado, imagen, profilaxis venosa y vacunación individual.

- **SPLASH: SPLASH ensayo 2020 PMID32936242**. https://pubmed.ncbi.nlm.nih.gov/32936242/ — Embolización preventiva frente vigilancia con embolización de rescate en centro especializado.

- **RENAL: WSES-AAST renal y urotrauma 2019**. https://pmc.ncbi.nlm.nih.gov/articles/PMC6886230/ — TC contraste/fase tardía, cistografía retrógrada, recursos y seguimiento.

- **EASTREN: EAST renal adulto 2023 PICO 1–4**. https://pmc.ncbi.nlm.nih.gov/articles/PMC9881253/ — Sin recomendación embolización vs observación en estable con sangrado, ni TC rutinaria vs por síntomas en alto grado.

- **EAU: EAU Urological Trauma 2026**. https://uroweb.org/guidelines/urological-trauma/chapter/urogenital-trauma-guidelines — Indicaciones de imagen, lesión uretral y vesical, seguimiento y manejo por especialista.

- **EAU26: EAU cambios 2026**. https://uroweb.org/guidelines/urological-trauma/summary-of-changes — Reestructuración del texto 2025, revisión completa prevista 2027, no atribuir evidencia nueva a todo texto.

- **PAN: WSES-AAST duodeno-pancreático y biliar 2019 tabla 2**. https://pmc.ncbi.nlm.nih.gov/articles/PMC6907251/ — Sospecha persistente, pruebas seriadas y TC repetida 12–24h en estable; referencia especializada.

- **DIA: EAST lesión diafragmática 2018**. https://www.east.org/education-resources/practice-management-guidelines/details/diaphragmatic-injury-evaluation-and-management-of — Laparoscopia frente TC en población seleccionada, certeza muy baja; no extrapolar a todas lesiones.

- **ABX: EAST profilaxis antibiótica trauma penetrante abdominal 2012**. https://www.east.org/education-resources/practice-management-guidelines/details/penetrating-abdominal-trauma%2C-prophylactic-antibiotic-use-in — Preoperatorio cobertura aerobios/anaerobios; si lesión víscera hueca ≤24h de profilaxis. No tratar infección establecida con límite profiláctico.

- **ERATIC: ERAS/IATSIC ERATIC 2025, Initial care paper 1**. https://pmc.ncbi.nlm.nih.gov/articles/PMC12338446/ — Profilaxis perioperatoria máximo 24h; en cerrado no rutinaria salvo sospecha/confirmación víscera hueca.

- **AASTAB: AAST consenso profilaxis UCI quirúrgica 2024**. https://pmc.ncbi.nlm.nih.gov/articles/PMC11149119/ — Diferencia perforación traumática operada dentro12h y tratamiento infección.

- **SIS: SIS actualización infecciones intraabdominales 2024 PMID38990709**. https://pubmed.ncbi.nlm.nih.gov/38990709/ — Selección, oportunidad, duración y control de foco; resumen consultado, no dosis extraída de él.

- **IAI: WSES/GAIS/SIS-E/WSIS/AAST 2021 rutas infección intraabdominal**. https://pmc.ncbi.nlm.nih.gov/articles/PMC8467193/ — Alternativas IV para otras infecciones intraabdominales, función renal normal; contraste no pauta específica trauma.

- **STOP: STOP-IT 2015 PMID25992746**. https://pubmed.ncbi.nlm.nih.gov/25992746/ — 518 pacientes, 4±1 días frente curso tras resolución, control adecuado del foco.

- **DUR: EAST duración cIAI 2023 PMID37316989**. https://pubmed.ncbi.nlm.nih.gov/37316989/ — ≤4 días tras control definitivo, no regla cuando foco no controlado.

- **PATCH: PATCH-Trauma 2023 PMID37314244**. https://pubmed.ncbi.nlm.nih.gov/37314244/ — Desenlace funcional 6 meses neutral; no prometer recuperación.

- **TET: CDC guía heridas tétanos actualizada septiembre 2026**. https://www.cdc.gov/tetanus/hcp/clinical-guidance/ — Vacuna según antecedentes y herida; TIG 250 UI IM si indicada, no herida menor limpia.

- **PAI: MinSalud PAI tomo4 2016 §15.3.2 p67 impresa**. https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/VS/PP/PAI/manual-ta-pai-tomo-4-2016.pdf#page=68 — Contraste nacional histórico documentado previamente: 250 UI y 500 UI alto riesgo/quemadura; validar esquema actual.

- **VAX: EAST vacunación tras embolización esplénica 2022 PMID36038390**. https://pubmed.ncbi.nlm.nih.gov/36038390/ — No rutina tras embolización adulta, individualizar función esplénica.

- **BSH: BSH asplenia/hipoesplenismo 2024 PMID38600782**. https://pubmed.ncbi.nlm.nih.gov/38600782/ — Prevención de infección y vacunación ante pérdida de función, incluye embolización como posible riesgo.

## Documentos privados relacionados (sin autorización de pautas)
- R1: torax-candidato-matriz-v1.json; blob 3ffcf093120bad00e727a0e8d13a8e9a342fb1f2.
- R2: craneo-cara-candidato-matriz-v1.json; blob feb95c9543050877ed8372cbf435a482b00081b7.
- R3: cuello-columna-candidato-matriz-v1.json; blob fc38ccfe2f3a1b5c4d684efc5ebbc9fd96f4eb86.
- R4: dolor-abdominal-agudo-candidato-matriz-v1.json; blob 76887bdfad87c9cad774cae2c3ccfe227864ac55.
- R5: vademecum-productos-acido-tranexamico.json; blob 7b53f83527abbd9529c09d679c3f0141ca7552b2.
- R6: vademecum-productos-ceftriaxona-iv.json; blob 8ab88044de4f041f43ee2c48984d1194a810fdb0.
- R7: vademecum-productos-piperacilina-tazobactam.json; blob fb482029fb7d04a0e95423e6795ce9fee1169971.
- R8: vademecum-productos-meropenem.json; blob fa6f9b572678de8c747b288f843f2942123e2883.
- R9: vademecum-morfina-iv-colombia.json; blob c39b0603514d6a3f0b41f2c1dcbbea05cd9e972f.
- R10: vademecum-productos-heparinas.json; blob d587f8646c68250d45981f0214b954b32e9685a0.

## Validación y capacidad
Pendiente revisión médica de 24 hallazgos; comprobación de referencia, imagen, sangre, cirugía, vigilancia, antibiograma, preparados locales y esquema antitetánico/inmunización. Ninguna pauta se activa; sin nuevos CUM ni datos de pacientes.
