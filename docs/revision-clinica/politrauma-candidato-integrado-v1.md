# Politrauma y evaluación inicial — candidato documental adulto v1
01/01/2027 Colombia. Borrador privado pendiente de validación clínica. Identidad Urgencias / Trauma / Politrauma y evaluación inicial; motor sin ruta específica.

## Mapa de decisiones
Las salidas P03 y P23 son concurrentes. El mapa no ejecuta órdenes. No se da alta desde esta ruta.
| Nodo | Decisión | Conducta | Salidas | Fuentes |
|---|---|---|---|---|
| P01 | Identificar paciente y alcance | Adulto ≥18 años con trauma mayor posible o confirmado, múltiples regiones o alteración fisiológica. Embarazo, pediatría y población especial requieren adaptación urgente; no demorar medidas vitales. Registrar hora de lesión, mecanismo y tratamientos previos. | adulto en alcance → P02 ; población especial → P31 | WHO, BEC, N39, CO |
| P02 | Prioridad y aviso | Evaluar seguridad, protección personal, triage y necesidad de equipo de reanimación. Activar comunicación con centro resolutivo y transporte desde el inicio si lesión mayor o falta de capacidad; distribuir tareas o, si médico solo, pedir apoyo y priorizar amenazas reversibles. | todos → P03 | WHO, EU, CO, TRANSFER |
| P03 | Valoración primaria simultánea | Control de hemorragia externa catastrófica (X), vía aérea y protección cervical (A), ventilación (B), circulación (C), estado neurológico (D), exposición y temperatura (E). Registrar signos vitales, perfusión y tendencia. Las salidas son módulos concurrentes, NO opciones mutuamente excluyentes; volver a valoración primaria ante deterioro. | paro o periparo → P04 ; hemorragia externa crítica → P05 ; vía aérea → P06 ; ventilación → P07 ; circulación → P08 ; neurología y exposición → P20 | WHO, BEC, N39, EU, ERC |
| P04 | Paro o periparo | Confirmar si el trauma causó el paro o si evento médico precedió al trauma. Iniciar reanimación; en paro traumático priorizar corregir hipoxia, pérdida de volumen, neumotórax a tensión y taponamiento en paralelo según capacidades; sin habilidades avanzadas seguir soporte vital y traslado según sistema. No retrasar causas reversibles por epinefrina ni por imágenes. | causa médica probable → P30 ; causa traumática probable → P27 ; recuperación de circulación → P03 | ERC, N39, R3 |
| P05 | Hemorragia compresible | Presión directa; apósito hemostático/taponamiento cuando apropiado y personal entrenado. Torniquete en hemorragia de extremidad que amenaza vida si presión insuficiente o impracticable; registrar hora y sitio, no aflojar de forma intermitente. Sospechar sangrado interno concomitante. | todos → P08 | EU, N39, ERC, R6, R7 |
| P06 | Vía aérea | Valorar capacidad de hablar, protección, secreciones, estridor, lesiones faciales/cervicales y Glasgow. Apertura con protección cervical, aspiración y ventilación con bolsa-mascarilla según necesidad. Si no mantiene vía aérea/ventilación, manejo avanzado por equipo competente con plan alternativo y capnografía si intubado; no diferir oxigenación por collar. | amenaza no resuelta → P27 ; control inicial → P07 | WHO, N39, N41, R1, R2 |
| P07 | Ventilación | Examinar expansión, auscultación, saturación, esfuerzo, signos obstructivos y heridas. Hipoxia o insuficiencia requiere oxígeno/soporte. Sospecha tensión con inestabilidad o compromiso respiratorio grave exige intervención competente antes de imagen; taponamiento exige capacidad especializada. | amenaza persistente → P27 ; control inicial → P08 | N39, WHO, ERC, R3 |
| P08 | Circulación y perfusión | Buscar sangrado en tórax, abdomen, pelvis, huesos largos y exterior; pulso, presión y tendencias, piel, conciencia, llenado capilar. Una presión o hemoglobina normal temprana no excluye sangrado; considerar choque obstructivo, neurogénico y cardiogénico además de hemorrágico. | sangrado significativo o sospecha → P09 ; choque sin causa clara → P19 ; estabilidad sostenida → P20 | EU, WHO, N39, R2, R3, R4, R5 |
| P09 | Activación hemorragia mayor | Activar protocolo local de hemorragia masiva y solicitar hemostasia definitiva; acceso venoso periférico, intraóseo si no se logra y entrenado. Obtener muestras sin retrasar traslado, tipo y compatibilidad, hemograma, coagulación, fibrinógeno, calcio ionizado, gas/lactato si disponibles. No esperar puntuación de riesgo aislada. | todos → P10 | EU, N39 |
| P10 | Metas según lesión asociada | Sin lesión cerebral/medular y con hemorragia no controlada, Europa R13 propone sistólica 80–90 mmHg (media 50–60). Si trauma cerebral grave (Glasgow ≤8), media ≥80 según R13; revisar metas regionales y características del paciente. Europa desaconseja hipotensión permisiva con lesión cerebral o medular; NICE 1.5.21 distingue lesión dominante (si sangrado domina mantiene restricción, si TCE domina menos restrictiva para perfusión cerebral). En coexistencia no aplicar meta automática y coordinar control urgente. En mayor o hipertenso crónico individualizar. | sin lesión neurológica probable → P11 ; lesión cerebral o medular posible → P11 | EU, N39, R1, R2 |
| P11 | Reposición y disponibilidad | Priorizar sangre/hemostasia según protocolo y capacidad. NICE evita cristaloides para sangrado activo intrahospitalario con protocolo de sangre; Europa admite cloruro sodio 0,9% o cristaloide balanceado inicial restrictivo. Si no hay sangre, reposición prudente titulada a perfusión, sin bolos de litros fijos ni retrasar remisión. En trauma craneal grave evitar líquidos hipotónicos, incluido Ringer lactato según R15. | hemocomponentes accesibles → P12 ; no disponibles → P13 | EU, N39, CO |
| P12 | Hemoterapia | Si protocolo disponible y personal habilitado, iniciar componente compatible según urgencia y banco de sangre. NICE plasma:eritrocitos 1:1; Europa permite plasma:eritrocitos al menos 1:2 o estrategia eritrocitos y fibrinógeno/crioprecipitado; transición temprana a laboratorio. No confundir orden de ratios ni número de bolsas con dosis equivalente. | todos → P14 | N39, EU, PROPPR, SWIFT, TOWAR |
| P13 | Sin banco de sangre | No sustituir sangre por vasopresor ni intentar transfusión improvisada. Control inmediato de sangrado, cristaloide restrictivo como puente según perfusión, calentamiento, consulta y traslado prioritario. Mantener soporte durante espera y informar explícitamente falta de hemoderivados. | todos → P14 | WHO, EU, N39, CO, TRANSFER |
| P14 | Antifibrinolítico y registro único | En hemorragia significativa o riesgo, valorar ácido tranexámico temprano dentro de 3 h desde lesión. Contraste EU R23: 1 g IV en 10 min, luego 1 g IV durante 8 h. No esperar estudio viscoelástico cuando está indicado. Confirmar hora y dosis previas y no duplicar con ruta craneal/abdominal/pélvica. No iniciar rutinariamente >3 h; excepción NICE por hiperfibrinólisis documentada especializada. | sangrado persiste o alteración coagulación → P15 ; sin sangre/laboratorio o hemostasia pendiente → P18 ; control inicial → P17 | EU, N39, CRASH, TIMING, PATCH, PATCHTIME, R9, R10 |
| P15 | Coagulopatía y calcio | Monitorizar parámetros disponibles y dirigir reposición a déficit con banco de sangre. Europa: fibrinógeno ≤1,5 g/L o defecto viscoelástico con sangrado; plaquetas objetivo >50×10⁹/L en sangrado y >100×10⁹/L en TCE; calcio ionizado normal 1,1–1,3 mmol/L. Evitar crioprecipitado de dosis alta universal: CRYOSTAT-2 no mostró beneficio mortalidad. | recursos disponibles y protocolo → P16 ; sin recurso → P18 | EU, CRYO, R11, R15 |
| P16 | Reversión y vigilancia de hemoterapia | Registrar anticoagulante, última toma y función renal si disponible; consultar reversión específica según fármaco, no transfundir plaquetas o concentrado protrombínico universalmente. Vigilar temperatura, perfusión, reacciones, calcio, coagulación y hemograma seriado. No umbral aislado de Hb para decidir transfusión en hemorragia activa; individualizar anemia cerebral posterior. | todos → P17 | EU, N39, HEMOTION, TRAIN, TRAIN26 |
| P17 | Respuesta a medidas | Revalorar pulso, presión, ventilación, estado mental, sangrado, temperatura, perfusión y lactato si disponible. Respuesta transitoria o nula obliga presumir hemorragia persistente/causa alternativa y control definitivo urgente. No etiquetar estabilidad por una sola medición. | nula o transitoria → P18 ; sostenida → P20 | EU, N39, WHO |
| P18 | Choque persistente | Buscar fuente no controlada, descartar causa obstructiva y lesión miocárdica/medular. Europa R14 permite noradrenalina transitoria adicional a volumen si no alcanza meta, no sustitución de sangre/control de fuente; requiere bomba, concentración verificada, vigilancia y competencia. No iniciar por cálculo automático. | todos → P27 | EU, ERC, R12 |
| P19 | Choque no hemorrágico o mixto | Descartar primero sangrado oculto y obstrucción. Considerar neurogénico en lesión medular con hipotensión y posible bradicardia, disfunción miocárdica, sepsis/anafilaxia o evento médico desencadenante; ecografía/ECG si disponibles sin retrasar tratamiento. | inestabilidad o diagnóstico incierto → P27 ; estabilidad sostenida → P20 | WHO, EU, ERC, R2, R3 |
| P20 | Neurológico y exposición | Glasgow por componentes y tendencia, pupilas, glucosa si alteración de conciencia, déficit lateral o medular, examen de piel/espalda con protección espinal y prevención de hipotermia. No atribuir confusión a alcohol, dolor o sedación sin descartar lesión grave. | alteración grave o deterioro → P27 ; amenaza vital excluida provisionalmente → P21 | WHO, BEC, N41, R1, R2 |
| P21 | Imagen según respuesta | Inestable no respondedor: imagen mínima que cambie intervención inmediata; no enviar a tomografía si retrasa control. Estable sostenido o respondedor: considerar tomografía según sospecha y capacidad; responder transitorio sigue de alto riesgo. FAST negativo no excluye hemorragia peritoneal/retroperitoneal ni lesión de víscera hueca. | inestabilidad, falta imagen crítica o resultado grave → P27 ; imagen posible sin retraso y estabilidad → P22 ; imagen no indicada después de examen → P22 | N39, EU, REACT, R3, R4, R5 |
| P22 | Valoración secundaria | Tras atender amenazas vitales, historia de signos, alergias, medicamentos (anticoagulantes), antecedentes, última ingesta y evento; inspección y palpación de cabeza a pies, neurovascular antes/después de inmovilización, heridas y dolor. No retrasar remisión para completar secundaria. | todas las regiones valoradas en paralelo → P23 | WHO, BEC, CHECK, N39 |
| P23 | Rutas regionales simultáneas | No elegir una única región en politrauma. Enlazar, según hallazgos, cráneo/cara, cuello/columna, tórax, abdomen, pelvis, miembros superiores/inferiores y quemaduras. Compartir registros de hora, dosis, accesos y medidas; una sola indicación activa por fármaco. Fractura de pelvis hemorrágica requiere estabilización y centro resolutivo; no repetir maniobras de compresión. | lesión grave o incertidumbre de múltiples regiones → P27 ; lesión aislada tras evaluación → P24 | R1, R2, R3, R4, R5, R6, R7, R8, WHO |
| P24 | Analgesia y medidas complementarias | Evaluar dolor, inmovilizar fracturas, curar heridas y verificar tétanos/antibióticos solo según ruta regional. NICE morfina IV titulada primera opción en trauma mayor, ketamina analgésica segunda si precisa; vigilar ventilación, presión y conciencia. Evitar suma de opioides, AINE con sangrado/lesión renal. Dosis y preparación requieren ficha revisada. | dolor/lesión sin control o recurso → P27 ; control inicial → P25 | N39, R6, R7, R13, R14 |
| P25 | Reevaluación y disposición | Repetir valoración primaria, secundaria y signos o lesiones ocultas según evolución; confirmar que no persisten criterios de trauma mayor, no hay discrepancia de mecanismo/examen ni necesidad de recurso no disponible. Conservar señal de paro, choque, hemorragia significativa o lesión mayor ocurridos en cualquier momento, aunque mejoren: estos casos no pueden delegarse a una ruta menor. No alta automática en esta ruta. | trauma mayor confirmado o sospecha → P27 ; deterioro → P03 ; lesión aislada menor tras descartar riesgo → P26 | WHO, CHECK, N39 |
| P26 | Delegar decisión en ruta específica | Solo si TODOS los criterios acumulativos se cumplen, incluyendo ausencia de antecedentes de paro, choque, hemorragia significativa o trauma mayor durante el episodio. Evaluación completa y repetida confirma lesión aislada de bajo riesgo, sin lesión oculta sospechada ni barrera de retorno. Aplicar criterios de alta de la ruta regional pertinente y juicio médico; no emisión de alta desde politrauma. | Fin de evaluación | WHO, R1, R2, R3, R4, R5, R6, R7, R8 |
| P27 | Remisión urgente | Comunicar evolución, mecanismo, lesiones, tiempos, signos, Glasgow, intervenciones y respuesta; seleccionar receptor capaz de hemostasia/cirugía/neurotrauma según necesidades. Coordinar transporte asistencial, soporte y personal; no esperar normalización completa si fuente sangrante solo tratable en destino. | transporte aún no disponible → P28 ; receptor y transporte coordinados → P29 | TRANSFER, WHO, CO, ERC |
| P28 | Espera del transporte | Mantener control de hemorragia, vía aérea, oxígeno, perfusión, temperatura y vigilancia; consultar regulación/receptor, reevaluar después de cada medida y ante cambio. Evitar interrupción de infusión o pérdida de oxígeno, registrar consumo y recursos. | deterioro → P03 ; traslado disponible → P29 | TRANSFER, CO, WHO |
| P29 | Traslado y entrega | Entregar historia, diagnósticos, riesgos, pruebas, fármacos/dosis/horas, dispositivos, medidas pendientes y respuesta. Asegurar monitorización y oxígeno suficientes, plan ante complicaciones y comunicación durante transporte; confirmar recepción. | Fin de evaluación | TRANSFER, WHO, CO |
| P30 | Paro médico probable | Continuar algoritmo de soporte vital adulto por causa médica y evaluar lesiones concomitantes; no omitir causas traumáticas cuando coexistentes. | Fin de evaluación | ERC |
| P31 | Población especial | Atender amenazas vitales y consultar ruta pediátrica/obstétrica o especializada, sin extrapolar objetivos de hipotensión, transfusión o dosis adultas. | Fin de evaluación | WHO, BEC, N39 |

## Tarjetas documentales de tratamiento y soporte

### T1 Reposición inicial con cristaloide si sangre no disponible
Cloruro de sodio 0,9% IV o solución balanceada apropiada, titulación a perfusión y respuesta; evitar hipotónicas en TCE grave. Europa R15 cita 1–1,5 L como límite orientativo de salino en su discusión, no bolo ni techo universal frente a espera prolongada.
No una dosis fija por peso ni por tiempo. No retrasar hemostasia, corregir hipotermia y reevaluar tras cada aporte. NICE distingue escenario con sangre disponible.
Fuentes: EU N39 CO

### T2 Ácido tranexámico, sangrado significativo
EU R23: 1 g IV en 10 min y 1 g IV durante 8 h. Iniciar cuanto antes y ≤3 h desde lesión. En producto 100 mg/mL, 1 g corresponde aritméticamente a 10 mL de concentrado; velocidad de carga 100 mg/min y mantenimiento 125 mg/h, no confundir con volumen final.
Verificar concentración, función renal, contraindicaciones y formulación, diluyente/volumen/compatibilidad del producto y protocolo. No ampolla por equivalencia supuesta ni repetir carga si ya administrada. No superponer pauta TCE aislado NICE 2 g.
Fuentes: EU N39 R9 R10 R1

### T3 Transfusión inicial, hemorragia masiva
NICE plasma:eritrocitos 1:1. EU R25 plasma:eritrocitos ≥1:2 e índice alto de plaquetas o estrategia con eritrocitos más fibrinógeno/crioprecipitado. PROPPR compara plasma:plaquetas:eritrocitos 1:1:1 frente 1:1:2.
Solo con banco y protocolo de emergencia, verificación de identidad/compatibilidad, productos y monitorización. No multiplicar unidades sin conocer presentación de cada componente. No sangre total improvisada.
Fuentes: EU N39 PROPPR SWIFT TOWAR

### T4 Déficit de fibrinógeno con hemorragia mayor
EU R29: fibrinógeno ≤1,5 g/L (150 mg/dL) o déficit funcional; propuesta inicial 3–4 g de fibrinógeno o equivalente de crioprecipitado según banco, repetir dirigido por niveles.
No aplicar de forma empírica universal ni equiparar bolsas locales a 15–20 unidades individuales del texto europeo sin verificación. Dosis, reconstitución y velocidad de producto no confirmadas; especialista y banco.
Fuentes: EU CRYO

### T5 Plaquetas en sangrado mayor
EU R30 sugiere mantener >50×10⁹/L, o >100×10⁹/L con TCE; propuesta inicial 4–8 unidades individuales o un producto de aféresis.
No equivalencia automática de productos o indicación por conteo aislado; protocolo local, reevaluar y distinguir reversión de antiagregación.
Fuentes: EU

### T6 Hipocalcemia durante trauma/transfusión
EU R31 recomienda medir calcio ionizado, objetivo rango normal 1,1–1,3 mmol/L, corregir hipocalcemia con cloruro de calcio; <0,9 mmol/L amerita corrección rápida, <0,8 se asocia con arritmias.
No una dosis empírica universal por unidad transfundida. Cloruro y gluconato no equivalentes por masa; comprobar concentración, calcio elemental, administración y acceso seguro, ECG, extravasación y compatibilidad. Preparación local pendiente; no automatizar.
Fuentes: EU R11 R15

### T7 Noradrenalina, puente en hipotensión grave persistente
EU R14: añadir a reposición si no se alcanza meta pese a medidas restrictivas; su discusión contempla uso transitorio si sistólica <80 mmHg sin respuesta.
No sustituir volumen, hemostasia o sangre, no bolo. Dosis de inicio, dilución, bomba, vía, extravasación y objetivo requieren ficha/protocolo local; no importar pauta de sepsis o neurogénico.
Fuentes: EU R12 R2

### T8 Analgesia de trauma mayor
NICE NG39: morfina IV titulada, considerar ketamina analgésica segunda línea; en lesión aislada usar pauta específica.
Control respiratorio, hemodinámico y neurológico. Usar ficha previamente revisada; no administrar morfina/fentanilo simultáneamente por tener varias rutas. No extrapolar dosis de dolor aislado a shock.
Fuentes: N39 R13 R14

## Criterios acumulativos para delegar a ruta de lesión menor
evaluacion_primaria_y_secundaria_repetida, estabilidad_sostenida, sin_paro_ni_choque_en_el_evento, sin_alteracion_neurologica_o_respiratoria_grave, sin_hemorragia_significativa_ni_necesidad_transfusion, sin_trauma_mayor_sospechado_o_confirmado, lesion_aislada_identificada, sin_lesion_oculta_sospechada, sin_recurso_critico_faltante, plan_de_seguimiento_y_retorno, decision_medica_en_ruta_regional. No alta directa.

## Lista de preparación y entrega
receptor_capaz_y_aviso, transporte_personal_y_equipos_adecuados, soporte_vital_y_control_hemorragia_en_curso, oxigeno_y_recursos_suficientes, registro_tratamientos_previos_horas_y_dosis, vigilancia_continua_y_plan_complicaciones, entrega_y_recepcion_documentadas. No demorar control definitivo por completar casillas.

## Hallazgos y discrepancias
| ID | Tema | Barrera | Fuentes |
|---|---|---|---|---|
| H01 | Identidad y ámbito | Ruta exacta sin motor específico. Mantener ≥18 años; no confundir con módulos regionales o con pediatría/embarazo. | WHO N39 |
| H02 | Prioridad concurrente | XABCDE debe admitir amenazas simultáneas; evaluar desde el inicio necesidad de remisión, no completar todos los módulos antes de aviso. | WHO ERC TRANSFER |
| H03 | Paro traumático | ERC 2025 diferencia causa médica, corrección paralela hipoxia, hemorragia, tensión y taponamiento; si no entrenado soporte vital convencional y traslado. No equiparar con paro médico ni convertir ecografía en requisito. | ERC R3 |
| H04 | Hemorragia externa | Presión, torniquete si hemorragia amenaza vida y presión insuficiente, registrar hora. No retirada intermitente; verificar coexistencia de sangrado interno. | EU N39 R6 R7 |
| H05 | Vía aérea y ventilación | Protección cervical no debe impedir oxigenación; manejo avanzado solo competente, no imagen antes de tratar tensión inestable. | N39 N41 R1 R2 R3 |
| H06 | Identificar choque | No descartar sangrado por Hb o presión inicial normal. Tendencia clínica/lactato, múltiples compartimentos y mecanismos de choque; no activar regla de puntuación única. | EU N39 |
| H07 | Presión y cerebro/médula | R13 sistólica 80–90/media 50–60 sin lesión cerebral o medular vs media ≥80 en TCE Glasgow≤8. NICE 1.5.21 diferencia lesión dominante frente a EU: documentar prioridad y no regla común; hipertensión crónica y mayor individualizar. | EU R1 R2 |
| H08 | Cristaloides | NICE sin cristaloide en hemorragia intrahospitalaria con sangre disponible frente EU R15 inicial restrictivo salino o balanceado; evitar Ringer lactato en TCE grave según EU. Sin sangre puente con reevaluación, no volumen fijo. | N39 EU |
| H09 | Hemoterapia | NICE plasma:eritrocitos 1:1 vs EU ≥1:2 o fibrinógeno/crio y eritrocitos. PROPPR 680: mortalidad total no significativamente diferente; muerte por exanguinación 9,2% vs 14,6%. No proclamar supervivencia total superior. | N39 EU PROPPR |
| H10 | Sangre total | SWiFT 942 aleatorizados sin superioridad en muerte/transfusión 24 h; TOWAR 993 analizados 30 días 25,9% vs 20,5%, OR1,24 IC0,87–1,76. No superioridad ni equivalencia demostrada, ni dispensación improvisada. | SWIFT TOWAR |
| H11 | TXA ventana | CRASH-2 RR0,91 mortalidad total; subanálisis temporal favorable temprano y señal daño >3 h. PATCH favorable funcional 53,7% vs53,5% RR1,00 IC0,90–1,12, mortalidad secundaria 17,3 vs21,8% RR0,79 IC0,63–0,99. Análisis exploratorio 2025 ≤90 min RR0,64 vs >90 min 1,04 con IC cruzando 1; no nueva regla de exclusión. | CRASH TIMING PATCH PATCHTIME EU |
| H12 | TXA formulación única | 1 g/10 min y 1 g/8 h, un registro para todas rutas. Concentración aritmética no certifica preparación final ni intercambiabilidad; distinguir TCE aislado y uso previo. | EU N39 R1 R9 R10 |
| H13 | Fibrinógeno | R29 ≤1,5 g/L o déficit funcional con sangrado, 3–4 g inicial y repetición dirigida. CRYOSTAT-2 1604 asignados,1531 mortalidad 28 d 25,3% vs26,1% OR0,96 p0,74: no crioprecipitado empírico alta dosis universal; no refuta corrección de déficit. | EU CRYO |
| H14 | Plaquetas | R30 >50×10⁹/L sangrado y >100×10⁹/L TCE, 2C umbrales evidencia débil. No equivalencia de bolsas, no aplicar a antiagregación sin indicación. | EU |
| H15 | Calcio | EU ionizado 1,1–1,3 mmol/L; <0,9 corrección rápida, <0,8 arritmias asociadas. No evidencia de causalidad mortalidad por corrección. Cloruro vs gluconato, preparación y acceso verificados antes de pauta. | EU R11 R15 |
| H16 | Hemoglobina y TCE | EU R16 meta 70–90 g/L si transfusión indicada, no esperar umbral con hemorragia activa. HEMOTION 742 TCE ≤10 vs≤7 sin diferencia significativa primaria; TRAIN 9 vs7 en lesión cerebral aguda favoreció liberal; análisis TCE 2026 475 con desenlace favorece liberal, no mortalidad secundaria. No imponer 7 g/dL universal en TCE. | EU HEMOTION TRAIN TRAIN26 |
| H17 | Vasopresor | Noradrenalina adicional si no logra meta pese a reposición, evidencia baja; debe tratar causa. No pauta automática ni sustituir sangre. | EU ERC R12 |
| H18 | Diagnóstico por imágenes | NICE mínimo en inestable no respondedor; CT si respuesta/estabilidad y no demora. FAST negativo no excluye; REACT-2 no reducción mortalidad por CT corporal universal, no extrapolar a paciente inestable/rural. | N39 REACT R4 |
| H19 | Secundaria y rutas | Ocho rutas simultáneas referenciadas por identidad, no fusionarlas ni duplicar fármacos. Secundaria después de vitales; repetir tras cambio. | WHO BEC R1 R2 R3 R4 R5 R6 R7 R8 |
| H20 | Analgesia y prevención | Morfina IV titulada, ketamina segunda según NICE; no repetir opioides por ruta. Dosis concretas, compatibilidad y preparación según escenario no aprobadas. Antibiótico/tétanos según lesión, no universal. | N39 R6 R7 R13 R14 |
| H21 | Remisión sin recursos | Notificar tempranamente a receptor/regulación, no demorar por imagen/laboratorio o esperar normalización imposible. Soporte durante espera/traslado y reevaluación. CO histórico no sustituye normativa vigente ni certifica disponibilidad. | TRANSFER WHO CO |
| H22 | Salida segura | No alta en politrauma. Solo delegar a ruta aislada si descarta lesión mayor con examen y evolución, sin antecedente de shock/paro/lesión mayor y sin alarma; si incertidumbre, observación/remisión. | WHO CHECK N39 |

## Fuentes consultadas 01/01/2027

- **N39: NICE NG39 Major trauma 2016, §§1.1–1.8**. https://www.nice.org.uk/guidance/ng39/resources/major-trauma-assessment-and-initial-management-pdf-1837400761285 — Vía aérea, hemorragia, imagen, analgesia y documentación; aplicabilidad condicionada a recursos.

- **N41: NICE NG41 Spinal injury 2016**. https://www.nice.org.uk/guidance/ng41/chapter/recommendations — Protección espinal y evaluación; ver candidato regional.

- **EU: European guideline major bleeding and coagulopathy following trauma, 6ª ed 2023, R1–39**. https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/ — Control de fuente, reposición restrictiva, TXA, coagulación, temperatura y monitorización; contrastes posteriores separados.

- **WHO: OMS algoritmo de resucitación trauma**. https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/csy/rad/trauma-algorithm.pdf — Reconocer, valorar ABCDE, reevaluar y remitir; no sustituye tratamiento definitivo.

- **BEC: OMS/CICR Basic Emergency Care 2018, módulo trauma; diapositivas 2025**. https://www.who.int/publications/i/item/basic-emergency-care-approach-to-the-acutely-ill-and-injured — Primera atención en recursos limitados; historia y secundaria.

- **TRANSFER: OMS lista de traslado interinstitucional**. https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/csy/prehospital/interfacility-transfer-checklist.pdf — Preparación, comunicación, monitorización durante transporte y recepción.

- **CHECK: OMS listas de verificación clínicas**. https://www.who.int/tools/clinical-checklists — Revisión primaria/secundaria y transferencia.

- **CO: MinSalud Guías médicas atención prehospitalaria, 2012, trauma pp 150–158 y traslado pp 115–116**. https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/GT/Guia-medicas-atencion-prehospitalaria.pdf — Marco histórico colombiano de valoración y traslado; no acredita vigencia de todas las pautas farmacológicas ni disponibilidad de la IPS.

- **ERC: ERC 2025 Special Circumstances, fig 8 y pp 30–34**. https://www.erc.edu/media/wwufbysp/gl2025-06-spec-circ-e.pdf — Paro y periparo traumático, causas reversibles en paralelo y competencias; distinguir paro médico.

- **CRASH: CRASH-2 2010 PMID20554319**. https://pubmed.ncbi.nlm.nih.gov/20554319/ — 20.211 adultos aleatorizados; mortalidad 14,5% vs 16,0%; RR 0,91 IC95% 0,85–0,97.

- **TIMING: CRASH-2 análisis temporal 2011 PMID21439633**. https://pubmed.ncbi.nlm.nih.gov/21439633/ — Beneficio temprano en sangrado, señal de daño después de 3 h; análisis exploratorio.

- **PATCH: PATCH-Trauma 2023 PMID37314244**. https://pubmed.ncbi.nlm.nih.gov/37314244/ — 1310 reclutados; desenlace funcional favorable a seis meses sin diferencia demostrada; mortalidad 28 d secundaria.

- **PATCHTIME: PATCH análisis exploratorio 2025 PMID40751727**. https://pubmed.ncbi.nlm.nih.gov/40751727/ — Dentro de 90 minutos RR ajustado 0,64 IC95% 0,50–0,82; después 1,04 IC95% 0,74–1,47. No nuevo límite obligatorio.

- **PROPPR: PROPPR 2015 PMID25647203**. https://pubmed.ncbi.nlm.nih.gov/25647203/ — 680 pacientes, plasma:plaquetas:eritrocitos 1:1:1 frente 1:1:2; mortalidad total sin diferencia significativa, menos exanguinación con 1:1:1.

- **CRYO: CRYOSTAT-2 2023 PMID37824155; informe 2024 PMID39545850**. https://pubmed.ncbi.nlm.nih.gov/39545850/ — 1604 aleatorizados, 1531 análisis mortalidad 28 d 25,3% vs 26,1%, OR 0,96 p0,74; crioprecipitado empírico 6 g equivalente no mejora supervivencia.

- **SWIFT: SWiFT 2026 PMID41841706**. https://pubmed.ncbi.nlm.nih.gov/41841706/ — 942 aleatorizados, hasta dos unidades de sangre total frente componentes; sin superioridad en muerte/transfusión masiva 24 h.

- **TOWAR: TOWAR 2026 PMID42150044**. https://pubmed.ncbi.nlm.nih.gov/42150044/ — 1020 elegibles, 993 analizados; mortalidad 30 d 25,9% vs 20,5%; OR ajustado 1,24 IC95%0,87–1,76, sin superioridad de sangre total.

- **HEMOTION: HEMOTION 2024 PMID38869931**. https://pubmed.ncbi.nlm.nih.gov/38869931/ — 742 adultos TCE moderado/grave y anemia en cuidados críticos; umbrales ≤10 vs ≤7 g/dL, no diferencia significativa en desenlace neurológico primario.

- **TRAIN: TRAIN 2024 PMID39382241**. https://pubmed.ncbi.nlm.nih.gov/39382241/ — Lesión cerebral aguda en UCI; umbrales 9 vs 7 g/dL; favorable a liberal para desenlace neurológico. No extrapolar a exanguinación.

- **TRAIN26: TRAIN análisis TCE 2026 PMID42709438**. https://pubmed.ncbi.nlm.nih.gov/42709438/ — Subgrupo preespecificado 486 TCE, 475 desenlace primario; asociación favorable a liberal, sin diferencia mortalidad 28 d; no ensayo independiente.

- **REACT: REACT-2 2016 PMID27371185**. https://pubmed.ncbi.nlm.nih.gov/27371185/ — 1403 aleatorizados, 1083 análisis primario; tomografía corporal inmediata no redujo mortalidad hospitalaria frente estrategia selectiva.

## Referencias privadas (identidad por ruta y blob)
- R1: docs/revision-clinica/craneo-cara-candidato-matriz-v1.json; blob feb95c9543050877ed8372cbf435a482b00081b7.
- R2: docs/revision-clinica/cuello-columna-candidato-matriz-v1.json; blob fc38ccfe2f3a1b5c4d684efc5ebbc9fd96f4eb86.
- R3: docs/revision-clinica/torax-candidato-matriz-v1.json; blob 3ffcf093120bad00e727a0e8d13a8e9a342fb1f2.
- R4: docs/revision-clinica/abdomen-trauma-candidato-matriz-v1.json; blob 386c7c2b1b657f99a240883ef24d61d5a504db5d.
- R5: docs/revision-clinica/pelvis-candidato-matriz-v1.json; blob e513216bc199e4137dcd0da7337eaffac851875a.
- R6: docs/revision-clinica/miembros-superiores-candidato-matriz-v1.json; blob 76386f361055e714a9590e69d65945459ec37e98.
- R7: docs/revision-clinica/miembros-inferiores-candidato-matriz-v1.json; blob aad847375841d55e885479a6b0310baae8160185.
- R8: docs/revision-clinica/quemaduras-candidato-matriz-v1.json; blob 39773cd535de66561653ba4a9894f2ba40970517.
- R9: docs/revision-clinica/acido-tranexamico-control-documental.json; blob fc9a2d2111b8284beb22198aefd32603f7ae64f7.
- R10: docs/revision-clinica/vademecum-productos-acido-tranexamico.json; blob 7b53f83527abbd9529c09d679c3f0141ca7552b2.
- R11: docs/revision-clinica/vademecum-productos-cloruro-calcio.json; blob 526a385f5122ecb4dc4945c255472ded373bcc58.
- R12: docs/revision-clinica/vademecum-productos-noradrenalina.json; blob ff8dbd12f2484f67fd412f10d6df86287de14428.
- R13: docs/revision-clinica/vademecum-morfina-iv-colombia.json; blob c39b0603514d6a3f0b41f2c1dcbbea05cd9e972f.
- R14: docs/revision-clinica/vademecum-fentanilo-iv-colombia.json; blob b86362071e792f747788345b77153752c4929902.
- R15: docs/revision-clinica/cloruro-calcio-revision-20261231.md; blob 6338460c9e4fbfe78614c1ee4edcdddfb789662b.

## Validación
Pendiente revisión médica de los 22 hallazgos, hemostasia y hemoterapia local, formulaciones de tranexámico, calcio y vasopresor, analgesia y remisión. No nuevos CUM, no pacientes reales, no cambios del motor ni publicación.
