# Dolor abdominal agudo no traumático en adultos — candidato v1

**Borrador documental privado, pendiente de validación clínica por Emiro. No aprobado, no constituye prescripción ni herramienta asistencial. No publicar.**

Consulta 31/12/2026 Colombia. Padre 46bd20d647052f38c81c6e871a3cdd86ada6c9dc; index.html 20f0fa216eacd877463931d62d762bc5723aef22. Ruta exacta: Urgencias / Digestivo y urinario / Dolor abdominal. No confundir con Consulta externa / Motivos frecuentes / Dolor abdominal. No se modifica el motor ni se agregan expedientes o CUM.

## 1. Propuesta de flujo para revisión

Entrada por estabilidad; las ramas de amenaza se investigan en paralelo si rivalizan. No utilizar las salidas como selector automático, ni cerrar rutas especializadas por falta de exámenes. Las pruebas documentales solo comprueban correspondencia y barreras, no decisiones sobre pacientes.

| ID | Decisión | Conducta propuesta | Salidas | Fuentes |
|---|---|---|---|---|
| D01 | Delimitar población | Adulto de 18 años o más, dolor abdominal no traumático de inicio reciente. Si edad, trauma o embarazo avanzado cambian el alcance, seleccionar atención correspondiente; no descartar ectópico ni aplicar pautas de adulto a menores. | Adulto no traumático, incluido riesgo de embarazo temprano → D02; Fuera de alcance o datos insuficientes → D30 | NSW, MAT, CO |
| D02 | Priorizar estabilidad | Evaluar vía aérea, respiración, circulación, conciencia, exposición, perfusión, temperatura y dolor. Choque, síncope con mala perfusión, compromiso respiratorio o neurológico requieren atención inmediata; dolor extremo se prioriza aunque signos vitales sean conservados. | Compromiso vital o deterioro → D03; Estabilidad comprobada → D06; Estabilidad no comprobada → D03 | CO, NSW |
| D03 | Reanimación y traslado en paralelo | Asegurar vía aérea y ventilación según necesidad, monitorizar presión, pulso, oximetría y conciencia, canalizar acceso venoso si disponible, glucosa y muestras útiles sin retrasar traslado. Activar equipo de emergencia y receptor; valorar sangrado, sepsis y otras causas. | Paro o sin pulso → D30; Sospecha hemorrágica vascular o ginecológica → D04; Otros tipos de choque o causa no clara → D05 | CO, NSW, TRANSFER |
| D04 | Choque hemorrágico probable | Dolor súbito abdominal/lumbar, síncope, palidez o embarazo posible. Considerar aneurisma roto, ectópico y hemoperitoneo; coordinar cirugía/vascular u obstetricia y hemoderivados si disponibles. Evitar reanimación agresiva a normotensión en sospecha aneurisma roto; no aplicar meta vascular al embarazo. | Sospecha aórtica → D10; Ectópico u otra hemorragia ginecológica → D11; Otro sangrado o incierto → D27 | AAA, ECT, MAT, TRANSFER |
| D05 | Choque no hemorrágico o indeterminado | Reanimación dirigida a perfusión, reevaluar tras cada intervención; si existe infección probable activar ruta de sepsis. Evitar bolos automáticos si congestión o posible hemorragia. Si hipótesis incierta, no esperar resultados para activar traslado urgente. | Sepsis probable/definida o posible con choque → D16; Peritonitis o emergencia quirúrgica → D12; Otra causa o no resuelto → D27 | NSW, SSC, R1, TRANSFER |
| D06 | Historia y exploración enfocadas | Precisar inicio, progresión, localización, irradiación, vómito, deposiciones/gases, fiebre, sangrado, diuresis, menstruación y posibilidad de embarazo, cirugías, anticoagulantes, comorbilidades. Explorar abdomen, hernias y genitales según síntomas y consentimiento; evaluar tórax y perfusión. | Completar evaluación inicial → D07; Deterioro durante evaluación → D03 | NSW, EX, ESE |
| D07 | Analgesia temprana y medidas iniciales | Ofrecer analgesia y antiemético si indicado mientras se investiga; revisar medicación, función renal/hepática, alergias y posibilidad de embarazo. Ayuno si riesgo quirúrgico, vómitos persistentes o aspiración; no imponerlo a todo caso. Registrar dolor antes/después; no usar mejoría como descarte. | Tras primera valoración y medidas seguras → D08; Deterioro o depresión respiratoria → D03 | NSW, MOR, MOR2, OND |
| D08 | Buscar amenazas tiempo-dependientes | Dolor brusco, desproporcionado, peritonismo, sangrado, síncope, embarazo posible, distensión con vómito, dolor testicular/anexial o clínica coronaria. Edad avanzada, inmunosupresión, anticoagulación y cirugía previa aumentan cautela. Las ramas pueden coexistir: priorizar amenaza más inmediata y reevaluar las restantes. | Aneurisma/disecación sospechados → D10; Embarazo posible con dolor pélvico/sangrado o torsión → D11; Peritonismo o perforación → D12; Dolor desproporcionado o riesgo isquémico → D13; Oclusión intestinal o hernia complicada → D14; Equivalente anginoso u otra causa extraabdominal → D15; Infección grave o sangrado digestivo → D16; Sin alarma identificada, todavía en estudio → D09; Deterioro → D03 | NSW, AAA, AMI, PERF, ASBO, PEL, AHA |
| D09 | Pruebas orientadas | Seleccionar hemograma, creatinina, electrolitos, glucosa, orina y cultivo según cuadro; lipasa si sospecha pancreatitis, bilirrubina/transaminasas si hepatobiliar; lactato/gas si hipoperfusión, grupo y reserva si hemorragia, ECG y troponina si posible SCA. Prueba de embarazo si potencial gestacional, incluso sin amenorrea referida. No pedir paquete universal ni asumir normalidad de prueba no disponible. | Embarazo positivo, incierto relevante o torsión sospechada → D11; Foco localizado o diagnóstico orientador → D17; Sin localización o diagnóstico incierto → D23; Amenaza detectada → D08; Deterioro → D03 | ESE, NSW, AMI, IDSA, MAT, AHA |
| D10 | Riesgo aórtico | Dolor súbito abdominal, flanco o espalda, síncope o factores vasculares; ausencia de masa o normotensión no descarta. Ecografía aórtica focal si disponible y competente sin demora; angio-TC según receptor y estado. En ruptura probable, traslado vascular inmediato; hipotensión permisiva solo en contexto específico y con perfusión preservada. | Sospecha persistente o imagen no disponible/no concluyente → D27; Inestabilidad progresiva → D27 | AAA, NSW, TRANSFER |
| D11 | Embarazo ectópico y torsión | Comprobar embarazo y ubicación si hay recursos; ecografía transvaginal/transabdominal con Doppler según sospecha. Dolor intenso, shock o sangrado significativo: receptor obstétrico/quirúrgico urgente. No esperar beta-hCG seriada en inestables ni descartar torsión por Doppler aislado. Torsión testicular también requiere cirugía urgente. | Sospecha persistente de ectópico/torsión, deterioro o sin capacidad → D27; Evaluación especializada descarta amenaza y seguimiento definido → D24 | ECT, MAT, PEL, EX |
| D12 | Peritonitis y perforación | Defensa involuntaria, rigidez, dolor a movimiento o sospecha clínica; estabilizar, ayuno, consulta quirúrgica inmediata. TC si no retrasa; radiografía de tórax/abdomen si TC no pronta en sospecha úlcera perforada; radiografía negativa no excluye. Antibiótico temprano si perforación/infección probable y control de foco. | Perforación/peritonitis sospechada, sin certeza o sin imagen → D27 | PERF, SSC, R1 |
| D13 | Isquemia mesentérica | Dolor intenso discordante con examen, fibrilación auricular, aterosclerosis, hipoperfusión o diálisis. Angio-TC urgente arterial y venosa, no sustituir por TC simple; lactato normal y falta de signos peritoneales no excluyen. No esperar creatinina para decidir traslado; comunicar riesgo renal al receptor. | Sospecha o recurso insuficiente → D27; Peritonitis → D12 | AMI, ESVS25 |
| D14 | Obstrucción o hernia complicada | Distensión, vómito, ausencia de gases o deposiciones, cirugía previa o hernia. La diarrea no excluye obstrucción parcial. Ayuno, acceso, corrección guiada de líquidos/electrolitos y sonda si indicada y segura; TC y cirugía. Peritonitis, estrangulación o isquemia requieren cirugía sin demora. | Sospecha, hernia complicada, sin cirugía o imagen → D27; Peritonitis → D12 | ASBO, TRANSFER |
| D15 | Diagnóstico extraabdominal | Epigastralgia con riesgo coronario: ECG adquirido y revisado en primeros 10 min cuando sospecha SCA, troponina precoz sin retrasar referencia. Considerar cetoacidosis, neumonía, tromboembolismo y otras causas según hallazgos. No dar antiagregación o anticoagulación automática si sangrado o disección es posible. | Posible SCA, crisis metabólica u otra emergencia → D27; Alternativa grave descartada con evaluación apropiada → D17 | AHA, R2, R3, NSW |
| D16 | Sepsis o sangrado digestivo | Distinguir infección y hemorragia; vigilar perfusión y activar diagnóstico de foco. Sepsis probable/definida o choque con sospecha: antibiótico inmediato ideal en 1 h; posible sin choque: evaluación rápida y dentro de 3 h si persiste. No retrasar control quirúrgico de foco. Hematemesis/melena y compromiso: ruta de sangrado. | Choque, foco que requiere intervención, sangrado significativo → D27; Sin inestabilidad pero sospecha infecciosa persiste → D17 | SSC, R1, R4 |
| D17 | Orientar por localización sin anclarse | Dolor en fosa ilíaca derecha, hipocondrio derecho, epigastrio, flanco, fosa ilíaca izquierda o pelvis: orientar pruebas según clínica. Reevaluar todas las amenazas aunque exista diagnóstico presuntivo. | Fosa ilíaca derecha → D18; Hipocondrio derecho → D19; Epigastrio/pancreatitis → D20; Flanco/urinario → D21; Fosa ilíaca izquierda → D22; Pelvis/embarazo posible → D11; Inespecífico o multifocal → D23; Nueva alarma → D08 | ACR, IDSA, RUQ, PEL |
| D18 | Apendicitis | Migración a fosa ilíaca derecha o dolor focal; riesgo clínico e imagen según edad/embarazo y recursos. Ecografía no concluyente no excluye; si persiste sospecha, consulta quirúrgica, TC apropiada o referencia. No iniciar manejo ambulatorio con antibiótico por sospecha aislada. | Sospecha persistente o signos complicados → D27; Valoración completa reduce sospecha sin alarma → D24 | APP, ACEP, IDSA |
| D19 | Patología biliar | Dolor en hipocondrio derecho, fiebre, ictericia; solicitar ecografía, bilirrubina, perfil hepático y hemograma si disponibles. Fiebre/ictericia o disfunción orgánica sugieren colangitis; activar sepsis y centro con capacidad de drenaje. Ecografía negativa con sospecha requiere más evaluación. | Colangitis, colecistitis probable complicada o recurso insuficiente → D27; Estable y diagnóstico aclarado sin alarma → D24; Sepsis o deterioro → D16 | RUQ, PAN, SSC, IDSA |
| D20 | Pancreatitis y epigastralgia | Valorar 2 de 3 criterios de ACG: dolor característico, lipasa o amilasa >3 veces el límite superior normal (literal de esa guía), imagen compatible. Preferir lipasa y evaluar etiología; no atribuir a pancreatitis elevación aislada si clínica sugiere isquemia o SCA. Ecografía biliar; TC si diagnóstico incierto o sin mejoría 48–72 h en hospital, no esperar ese plazo si otra emergencia. Reanimación individualizada; no antibiótico profiláctico en pancreatitis estéril. | Pancreatitis probable con riesgo, diagnóstico incierto o sin observación adecuada → D27; Estable sin alarma tras evaluación completa → D24; Sospecha coronaria o isquémica → D08 | PAN, PANFULL, AMI, AHA |
| D21 | Vía urinaria y cólico | Valorar orina, creatinina, diuresis, fiebre y signos de obstrucción. Ecografía si disponible; TC sin contraste en sospecha litiásica no gestante, sin sustituir angio-TC vascular. Infección con obstrucción, anuria o deterioro renal requieren drenaje urgente más antibiótico dirigido a contexto. | Infección obstructiva, anuria, riñón único con deterioro o dolor no controlado → D27; Estable y amenaza descartada → D24; Dolor vascular posible → D10 | EAU, FLANK |
| D22 | Diverticulitis y otras causas del lado izquierdo | En adulto no gestante con sospecha diverticulitis, TC inicial según riesgo y acceso; sin TC, valorar ecografía competente/observación o referencia. No diagnosticar por localización sola ni iniciar régimen único. Complicación, sepsis o peritonismo necesitan cirugía. | Complicación o diagnóstico relevante no resuelto → D27; Bajo riesgo tras evaluación completa → D24 | IDSA, ACR, SSC |
| D23 | Dolor no localizado o prueba no disponible | Si persiste preocupación, TC abdominopélvica con contraste IV suele ser apropiada en adulto no gestante; ajustar protocolo a sospecha vascular, litiásica o embarazo. Sin imagen/laboratorio necesario: remitir; examen normal o resultado ausente no equivale a descarte. | Persiste riesgo o faltan recursos necesarios → D27; Observación segura y diagnóstico clínico de bajo riesgo → D24; Nueva alarma → D08 | ACR, AMI, PEL, FLANK, TRANSFER |
| D24 | Reevaluación seriada | Repetir constantes, perfusión, conciencia, examen abdominal, dolor, vómito y diuresis después de intervenciones y cambios. En bajo riesgo definir tiempo y responsable según protocolo local; no esperar una duración fija ante deterioro. Revisar resultados y reconsiderar diagnósticos omitidos. | Deterioro → D03; Alarmas nuevas o persistentes → D08; Derivación indicada o no se puede observar → D27; Persistencia sin alarma con observación y responsable → D25; Mejoría con evaluación completa → D26 | NSW, TRANSFER, RETURN |
| D25 | Observación segura | Registrar diagnóstico de trabajo, plan de nuevos exámenes, hora de reevaluación y responsable. No esperar a completar paneles si riesgo alto. Si el servicio no permite vigilancia o el cuadro no se aclara, referir. | Reevaluación → D24; Sin capacidad o empeora → D27 | NSW, TRANSFER, ACR |
| D26 | Comprobar condiciones de posible alta | Requiere estabilidad mantenida, sin alarma pendiente, causas graves razonablemente excluidas, dolor controlable, tolerancia oral cuando corresponda, plan de manejo específico, acceso verificable a retorno y seguimiento. No alta por analgesia, prueba negativa aislada ni faltantes. | Todas las condiciones verificadas por médico → D28; Falta alguna condición o seguimiento no factible → D27; Necesita observación y es segura → D25 | NSW, RETURN, TRANSFER |
| D27 | Coordinar atención definitiva | No esperar disponibilidad local de pruebas que no cambian traslado. Informar diagnóstico probable y alternativas, tiempos, signos vitales/tendencias, acceso, fármacos con dosis y hora, líquidos, alergias, pruebas y pendientes. Mantener monitorización y reevaluación mientras llega transporte; escalar ante demora o deterioro. Destino según cirugía general, vascular, obstetricia, urología o cuidado crítico. | Traslado/ingreso con entrega efectiva → D29; Paro, deterioro o necesidad de otra ruta crítica → D30 | TRANSFER, CO, SSC, AAA, AMI |
| D28 | Alta solo por decisión médica | Entregar diagnóstico probable y límites de certeza, tratamiento específico validado e instrucciones de regreso por dolor creciente o localizado, fiebre, vómito persistente, síncope, sangrado, distensión o ausencia de diuresis. Confirmar seguimiento y comprensión. No emitir alta automática. | Terminal documental | RETURN, NSW |
| D29 | Entrega a receptor | Registrar aceptación, destino, prioridad, condición durante traslado y pendientes. No equiparar solicitud de traslado con atención definitiva realizada. | Terminal documental | TRANSFER, CO |
| D30 | Ruta prioritaria fuera de alcance | Activar protocolo de paro, trauma, pediatría, obstetricia avanzada u otra emergencia según evaluación; si falta dato esencial, obtenerlo sin retrasar estabilización. Mantener atención y entrega clínica, sin alta automática. | Terminal documental | CO, TRANSFER, MAT |

## 2. Tarjetas de tratamiento: referencia no ejecutable

Las dosis de contraste corresponden a un protocolo extranjero y están bloqueadas para prescripción. No confundir dosis referencial con aprobación; no se ha completado conciliación colombiana de presentaciones adultas, ajustes, diluciones, velocidad y protocolo IPS. La ausencia de estos datos no debe convertir una orden en "dar analgésico".

### A1 — Acetaminofén

- **Indicación:** Dolor leve, adulto estable y vía oral segura
- **Dosis:** 1000 mg por vía oral una vez (referencia NSW, no pauta crónica).
- **Vía:** Oral
- **Tiempo:** Dosis única; contabilizar dosis previas.
- **Preparación:** No dilución; concentración/tableta adulta aún no conciliada.
- **Alternativa:** Si ayuno necesario o contraindicación, individualizar vía y alternativa; no extrapolar gotas pediátricas.
- **Vigilancia:** Hepatopatía, bajo peso, desnutrición o consumo de alcohol: revisar dosis total.
- Fuentes: NSW, R6

### A2 — Morfina

- **Indicación:** Dolor intenso, evaluación y monitorización disponibles
- **Dosis:** NSW: 5 mg IV en 16–65 años; 2,5 mg en ≥65; repetición única a 5 min (máx. 10/5 mg). A los 65 hay solapamiento literal: no asignar tramo por inferencia.
- **Vía:** IV
- **Tiempo:** Solo contraste documental: pico central puede tardar 30 min; no habilitar repetición automática.
- **Preparación:** No receta de preparación ni velocidad: validar presentación y protocolo; administración lenta, evitar error mg/mL.
- **Alternativa:** No automática en choque ni obstrucción sospechada; evaluar alternativa por médico.
- **Vigilancia:** Vigilar ventilación, sedación, presión y SpO2, capacidad de rescate; revisar depresores SNC y función renal.
- Fuentes: NSW, MOR, MOR2

### A3 — Fentanilo

- **Indicación:** Dolor intenso, alternativa a morfina bajo vigilancia
- **Dosis:** NSW: 50 microgramos IV 16–65; 25 microgramos ≥65; repetición única a 5 min, máximo 100/50 microgramos. Solapamiento literal a 65.
- **Vía:** IV
- **Tiempo:** No combinar con morfina como repetición automática; no activar intervalo hasta conciliación local.
- **Preparación:** Concentración, volumen, velocidad y dilución locales no verificados.
- **Alternativa:** No cambiar IV por intranasal sin formulación/dispositivo y entrenamiento.
- **Vigilancia:** Monitorización respiratoria/hemodinámica, rescate disponible y ajuste individual; no usar sin recursos.
- Fuentes: NSW

### A4 — Ondansetrón

- **Indicación:** Náuseas o vómito con indicación definida
- **Dosis:** NSW: 4 mg oral o IV/IM, repetir una vez a 60 min si persiste, máximo 8 mg en ese protocolo.
- **Vía:** Oral o IV/IM según valoración; no intercambiar automáticamente.
- **Tiempo:** Referencia extranjera; tiempo IV depende de producto/indicación, no confirmado para adulto local.
- **Preparación:** No copiar dilución pediátrica ni etiqueta extranjera.
- **Alternativa:** Si QT largo, alteración electrolítica, apomorfina o riesgo serotoninérgico, valorar alternativa.
- **Vigilancia:** Electrolitos y ECG si riesgo, vigilar arritmia y reevaluar causa del vómito.
- Fuentes: NSW, OND, R5

### A5 — Cristaloides isotónicos / hemoderivados si hemorragia

- **Indicación:** Reposición de volumen según causa
- **Dosis:** No incorporar bolo universal. ECAT contrasta bolos de 250 mL salino 0,9%, cada 10 min hasta 1000 mL en su protocolo de choque; ESVS ruptura aórtica restringe volumen y prefiere sangre cuando disponible.
- **Vía:** IV o intraósea si indicada y equipo entrenado; sangre según protocolo.
- **Tiempo:** Tras cada intervención, valorar perfusión y congestión; no fijar meta universal.
- **Preparación:** Soluciones listas, hemoderivados bajo protocolo y compatibilidad. No mezclar ni convertir esquemas.
- **Alternativa:** En pancreatitis ACG prefiere Ringer lactato; en hemorragia, control de sangrado.
- **Vigilancia:** Presión, pulso, conciencia, perfusión, diuresis, sobrecarga y tendencia.
- Fuentes: NSW, AAA, PAN, SSC, R1

### A6 — Antibiótico empírico dirigido al foco

- **Indicación:** Perforación, isquemia mesentérica, sepsis o infección obstructiva
- **Dosis:** No pauta universal: elegir según foco, gravedad, función renal, alergias, resistencia, stock y control de foco. No copiar ceftriaxona profiláctica de cirrosis.
- **Vía:** Vía y preparación según medicamento y cuadro; no prescribir desde esta tarjeta.
- **Tiempo:** Choque o sepsis probable/definida: inmediato ideal ≤1 h; posible sin choque: ≤3 h si preocupación persiste tras evaluación rápida.
- **Preparación:** Conciliación de esquemas intraabdominales específicos pendiente; no activar dosis, diluciones ni duración.
- **Alternativa:** Consultar ruta sepsis y cirugía/urología; no sustituye drenaje o cirugía.
- **Vigilancia:** Respuesta, cultivos si no retrasan, función renal, alergias, control del foco y desescalamiento.
- Fuentes: SSC, AMI, PERF, EAU, R1, R7

## 3. Registro de discrepancias y seguridad

| ID | Situación | Barrera y corrección propuesta | Fuentes | Estado |
|---|---|---|---|---|
| DA-01 | Ruta exacta sin motor específico; identidad homónima | No asociar a Consulta externa / Motivos frecuentes / Dolor abdominal ni a trauma. | CO, ESE | pendiente de validación |
| DA-02 | Estabilidad desconocida no es estabilidad | No permitir destino de bajo riesgo sin valoración inicial completa; triage I inmediato, II ≤30 min no es espera de traslado. | CO, NSW | pendiente de validación |
| DA-03 | Hipotensión permisiva específica de aneurisma roto, no de todo choque | No usar meta 70–90 en ectópico/sepsis ni bajar presión activamente; ESVS I C, evidencia limitada. | AAA, SSC, ECT | pendiente de validación |
| DA-04 | Dolor desproporcionado o clínica de isquemia con lactato normal | No excluir isquemia con lactato, dímero D o radiografía; angio-TC arterial/venosa urgente. | AMI, ESVS25 | pendiente de validación |
| DA-05 | Ectópico y torsión aun sin presentación clásica | No demorar con beta-hCG seriada ni declarar exclusión por Doppler aislado; consulta especializada. | ECT, MAT, PEL, EX | pendiente de validación |
| DA-06 | Perforación con radiografía negativa | No descartar ni retrasar cirugía; TC si disponible sin interferir con traslado. | PERF | pendiente de validación |
| DA-07 | Obstrucción parcial con diarrea y riesgo de estrangulación | No esperar 72 h fuera de contexto quirúrgico; no alta sin evaluación. | ASBO | pendiente de validación |
| DA-08 | Apendicitis 2025 publicada 2026 | Resumen accesible, no texto completo; 24 h es cirugía no complicada seleccionada, no espera rural. No antibiótico ambulatorio automático. | APP, ACEP | pendiente de validación |
| DA-09 | Ecografía biliar no concluyente y colangitis | No descartar por ecografía aislada; acceso a drenaje y sepsis según gravedad. | RUQ, PAN, SSC | pendiente de validación |
| DA-10 | Pancreatitis versus isquemia y SCA | No esperar 48–72 h para excluir otra emergencia ni usar antibiótico profiláctico en pancreatitis estéril; no diagnosticar por enzimas aisladas ni automatizar el límite exacto. | PAN, PANFULL, AMI, AHA | pendiente de validación |
| DA-11 | Cólico renal con infección/obstrucción | No tratar como cólico simple ni sustituir drenaje por antibiótico. | EAU, FLANK | pendiente de validación |
| DA-12 | Epigastralgia como equivalente coronario | ECG temprano y troponina si sospecha; no demorar traslado por prueba faltante ni antiagregar automáticamente con posible disección/sangrado. | AHA, R2 | pendiente de validación |
| DA-13 | Antibiótico ligado a foco y sepsis | No usar una pauta para dolor inespecífico ni importar ceftriaxona profiláctica de cirrosis; no demorar control de foco. | SSC, R1, R7 | pendiente de validación |
| DA-14 | Analgesia precoz sin falsear resolución | No diferir por temor a enmascarar; no interpretar mejoría como descarte, evaluar seguridad y repetir examen. | NSW, MOR | pendiente de validación |
| DA-15 | Edad exactamente 65 y repetición de opioide | ECAT contiene intervalos solapados; morfina pico central 30 min frente a redosis a 5 min. No resolver automáticamente ni combinar opioides. | NSW, MOR2 | pendiente de validación |
| DA-16 | Ondansetrón y QT/velocidad | No extrapolar producto pediátrico o pauta posquirúrgica a adulto; revisar QT, electrolitos, interacciones. | NSW, OND, R5 | pendiente de validación |
| DA-17 | Sondas y ayuno no rutinarios para todo dolor | ESE 2021 vencimiento declarado 2 años; ECAT condiciona ayuno por riesgo. No copiar sondas sistemáticas ni manejo local histórico. | ESE, NSW, ASBO | pendiente de validación |
| DA-18 | Capacidad limitada y pruebas ausentes | Ausencia de imagen no es resultado negativo; no demorar traslado, acordar vigilancia y recepción. | TRANSFER, ACR | pendiente de validación |
| DA-19 | Disposición con seguimiento verificable | No alta automática por mejoría, prueba aislada o diagnóstico incierto; falta de retorno bloquea alta. | RETURN, TRANSFER | pendiente de validación |
| DA-20 | Validación farmacológica y clínica | Sin fichas adultas locales conciliadas no habilitar dosis, vías, diluciones, velocidades ni calculadoras. Validar además red IPS antes de activar. | R5, R6, R7 | pendiente de validación |

## 4. Verificación por criterio

| Criterio | Estado |
|---|---|
| Valoración / alarma / diferenciación | Propuesta documentada; pendiente validación médica |
| Paraclínicos y disponibilidad | Propuesta documentada; sin confirmación de capacidad IPS |
| Tratamiento específico, alternativas, ajustes | Corregir y conciliar: no régimen universal; fichas adultas no aprobadas |
| Monitorización, reevaluación, traslado | Propuesta documentada; protocolo IPS y recurso no verificados |
| Alta y retorno | Condiciones acumulativas; no alta automática |
| Motor y dispositivo | Sin modificación; no prueba HP/iPad |

## 5. Fuentes consultadas y alcance

- **CO** [Ministerio de Salud, Resolución 5596 de 2015, arts. 3, 5 y 6; resumen oficial de triage](https://www.minsalud.gov.co/salud/prestacion-servicios/Paginas/triage.aspx). Clasificación dinámica. I inmediato, II máximo 30 min e incluye dolor extremo. No equivale a plazo de traslado. Consulta: 31/12/2026.
- **ESE** [ESE Carmen Emilia Ospina, SU-S1-G4 v2, 03/12/2021, pp. 3, 15–21 (histórico)](https://mapaprocesos.esecarmenemiliaospina.gov.co/mapa/7.%20Gesti%C3%B3n%20en%20atenci%C3%B3n%20de%20urgencias/2.%20Subprocesos/1.%20Gesti%C3%B3n%20en%20el%20servicio%20de%20urgencias/3.%20Guias/SU-S1-G4-V1Dolor_Abdominal_Agudo.pdf). Documento institucional, declara vigencia de dos años: no se comprobó actualización. No es guía nacional vigente. Contraste histórico, no copiar las dosis ni sondas rutinarias. Consulta: 31/12/2026.
- **NSW** [ACI NSW, Adult ECAT A7.1 Abdominal pain, junio 2024; valoración A–G, analgesia y náuseas](https://aci.health.nsw.gov.au/ecat/adult/abdominal-pain). Protocolo australiano de enfermería ≥16 años; aquí solo contraste adulto ≥18. Analgesia precoz con monitorización. No trasplantar categorías, dosis o recursos sin revisión local. Consulta: 31/12/2026.
- **EX** [ACI NSW, evaluación abdominal adulta](https://aci.health.nsw.gov.au/ecat/adult/assessment/abdominal). Examen abdominal y diferenciales, incluida torsión testicular. Consulta: 31/12/2026.
- **TRANSFER** [ACI NSW, paciente inestable y traslado urgente](https://aci.health.nsw.gov.au/networks/eci/clinical/tools/deteriorating-critically-ill). Reevaluación y consulta temprana con receptor. Adaptar tiempos y capacidad de traslado a la IPS. Consulta: 31/12/2026.
- **AAA** [ESVS 2024 aorta abdominal e ilíacas, sección 6.2.1, recomendación 72 (I C), doi:10.1016/j.ejvs.2023.11.002](https://www.sciencedirect.com/science/article/pii/S1078588423008894). Hipotensión permisiva en ruptura, solo conservando perfusión cerebral; PAS 70–90 mmHg se discute en contexto perioperatorio. No reducir farmacológicamente la presión para forzar meta ni extrapolar a otras causas. Consulta: 31/12/2026.
- **AMI** [WSES 2022 isquemia mesentérica, recomendaciones 1, 3–5, 7–9; doi:10.1186/s13017-022-00443-x](https://link.springer.com/article/10.1186/s13017-022-00443-x). Dolor desproporcionado (1C), radiografía no recomendada para excluir (1B), ningún laboratorio descarta (2B), angio-TC inmediata (1A); reanimación (1B), antibiótico precoz y cirugía ante peritonitis. Consulta: 31/12/2026.
- **ESVS25** [ESVS 2025 mesentérica y renal, recomendación 31 IIIb C y §5.3.4.1](https://www.sciencedirect.com/science/article/pii/S1078588425005167). No diagnosticar ni excluir por una medición aislada de lactato o dímero D. Angio-TC arterial y venosa aun con disfunción renal si sospecha. Consulta: 31/12/2026.
- **PERF** [WSES 2020 úlcera perforada y sangrante, pp. 4–10, doi:10.1186/s13017-019-0283-9](https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/pdf/). TC preferida; radiografía tórax/abdomen si TC no pronta (1C); ausencia de aire no descarta. Evaluación quirúrgica y antibiótico ante perforación. Consulta: 31/12/2026.
- **ASBO** [WSES Bologna 2017, publicado 2018, tabla 5 y manejo inicial, doi:10.1186/s13017-018-0185-2](https://link.springer.com/article/10.1186/s13017-018-0185-2). Obstrucción adherencial: ayuno, descompresión, líquidos y electrolitos. Peritonitis, estrangulación o isquemia excluyen manejo no operatorio. Ventana 72 h del contexto quirúrgico, no espera rural. Consulta: 31/12/2026.
- **APP** [WSES Jerusalem edición 2025, publicado 28/01/2026, JAMA Surgery 161:283–295, doi:10.1001/jamasurg.2025.6218, resumen público](https://pubmed.ncbi.nlm.nih.gov/41604201/). Estratificación más imágenes; antibióticos solos en pacientes seleccionados con apendicitis no complicada. 24 h para cirugía no complicada no autoriza demorar remisión. Texto completo no accesible en página abierta: no extraer esquemas ni grados específicos. Consulta: 31/12/2026.
- **ACEP** [ACEP 2023 política clínica apendicitis, preguntas 1–3, pp. 2, 8, 12](https://www.acep.org/siteassets/sites/acep/media/clinical-policies/appendicitis2023.pdf). Ecografía no concluyente no equivale a negativa; algoritmos de imagen según edad y riesgo. Consulta: 31/12/2026.
- **ACR** [ACR Acute Nonlocalized Abdominal Pain 2018, variantes 1–4](https://acsearch.acr.org/list/TopicNarrativePdf?topicId=125). En dolor no localizado, TC con contraste IV generalmente apropiada; variantes específicas se evalúan aparte. No exigir TC a todo caso de bajo riesgo. Consulta: 31/12/2026.
- **RUQ** [ACR Right Upper Quadrant Pain, revisión 2022, variantes 1–4](https://acsearch.acr.org/list/TopicNarrativePdf?topicId=132). Ecografía inicial cuando se sospecha enfermedad biliar; resultado no concluyente puede exigir imagen adicional. Consulta: 31/12/2026.
- **PAN** [ACG 2024 pancreatitis, resumen oficial p. 1](https://webfiles.gi.org/links/journals/AJG-Clinical-Guidelines-Highlights-Acute-Pancreatitis-2024-FINAL.pdf). Ecografía, TC si diagnóstico incierto o sin mejoría 48–72 h; valorar volumen pronto, Ringer lactato preferido; no antibiótico sin infección. Colangitis: CPRE dentro de 24 h. Consulta: 31/12/2026.
- **PANFULL** [ACG 2024 pancreatitis, texto original pp. 419–437, sección Diagnosis, DOI 10.14309/ajg.0000000000002645, p. 420 PDF](https://socgastro.org.br/novo/wp-content/uploads/2025/01/american_college_of_gastroenterology_guidelines_AcutePancreatitis.pdf#page=2). Dos de tres criterios: dolor característico, enzimas por encima de 3 veces el límite normal (literal del texto), imagen característica. No usar cifra aislada como diagnóstico; cotejar umbral exacto con Atlanta y laboratorio antes de automatizar. Consulta: 31/12/2026.
- **PEL** [ACR Acute Pelvic Pain in Reproductive Age Group 2023, variantes 1–4, pp. 11–12 sobre torsión](https://acsearch.acr.org/list/TopicNarrativePdf?topicId=161). Ecografía transabdominal, transvaginal y Doppler cuando etiología ginecológica; adaptar al resultado de embarazo. No excluye torsión por un resultado aislado. Consulta: 31/12/2026.
- **ECT** [NICE NG126 evidencia clínica completa, p. 19 (antecedente CG154)](https://www.nice.org.uk/guidance/ng126/evidence/full-guideline-pdf-6772587518). Inestabilidad o preocupación por sangrado/dolor significativo: urgencias. Página actual de recomendaciones no cargó; no inferir criterios de metotrexato. Consulta: 31/12/2026.
- **MAT** [MinSalud Resolución 3280 de 2018, anexo materno perinatal, p. 255](https://www2.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%203280%20de%2020183280.pdf). En contexto IVE, sospecha ectópico obliga confirmar localización antes de tratamiento; no es protocolo completo de embarazo ectópico. Consulta: 31/12/2026.
- **EAU** [EAU Urolithiasis, capítulo manejo de sepsis/anuria en riñón obstruido, versión web consultada 31/12/2026](https://uroweb.org/guidelines/urolithiasis/chapter/guidelines). Obstrucción infectada/anuria: emergencia, drenaje y antibiótico temprano, no cólico simple. Consulta: 31/12/2026.
- **FLANK** [ACR Acute Onset Flank Pain 2023, variantes 1–4](https://acsearch.acr.org/list/TopicNarrativePdf?topicId=26). TC sin contraste usualmente apropiada en sospecha litiásica no gestante; adaptar a embarazo y riesgo vascular. Consulta: 31/12/2026.
- **IDSA** [IDSA 2024 infección intraabdominal complicada, preguntas de imágenes y cultivos](https://www.idsociety.org/practice-guideline/intra-abdominal-infections/). TC inicial sugerida en diverticulitis adulta no gestante, evidencia muy baja; el documento no define un esquema antibiótico universal. Consulta: 31/12/2026.
- **SSC** [SSC 2026 adultos, inicio antibiótico y control del foco](https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026). Choque o sepsis probable/definida: antibiótico inmediatamente, ideal ≤1 h; posible sin choque: evaluación rápida y ≤3 h si persiste sospecha. Control de foco ideal ≤6 h si indicado, certeza muy baja. Consulta: 31/12/2026.
- **AHA** [AHA/ACC 2021 dolor torácico, equivalentes anginosos; diapositiva 33](https://professional.heart.org/en/science-news/2021-guideline-for-the-evaluation-and-diagnosis-of-chest-pain/-/media/DEC633637F414AD5BD6937B3059ECAB9.ashx). ECG revisado ≤10 min ante sospecha pertinente; troponina precoz; no demorar traslado por pruebas. Consulta: 31/12/2026.
- **MOR** [DailyMed morphine sulfate IV, §§5.2, 5.10–5.12, etiqueta extranjera de contraste](https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=ee8057d1-ed12-4e18-9efa-d83504abf612&type=display). Depresión respiratoria, choque circulatorio y obstrucción intestinal sospechada/confirmada; no activar dosis automática. Consulta: 31/12/2026.
- **MOR2** [DailyMed morphine sulfate injection, §5.2, etiqueta extranjera de contraste](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1034467f-d436-4b87-a902-c7e8885daa8a). Efecto central máximo puede retrasarse 30 min: la repetición precoz precisa conciliación, no equivalencia local. Consulta: 31/12/2026.
- **OND** [DailyMed ondansetron IV/IM, §§2, 4, 5.2, 5.3, etiqueta extranjera de contraste](https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=1a44601b-c31c-4779-a688-28cc4cc75e8b&type=display). Riesgo QT y arritmia, precaución en alteraciones electrolíticas, interacción apomorfina y serotoninérgica. No extrapolar velocidad posquirúrgica a todos los casos. Consulta: 31/12/2026.
- **RETURN** [ACI NSW abdominal pain fact sheet, recomendaciones de regreso](https://aci.health.nsw.gov.au/networks/eci/clinical/ed-factsheets/abdominal-pain). Persistencia o nuevos síntomas justifican nueva evaluación; no reemplaza criterios de alta clínica. Consulta: 31/12/2026.

### Referencias internas fijadas al padre (solo borradores; no equivalencias terapéuticas)
- R1: [sepsis-y-choque-septico-candidato-integrado-v2.md](sepsis-y-choque-septico-candidato-integrado-v2.md), blob b55a6b7f74abf8e6e866ca9f039c93f66fd168de.
- R2: [dolor-toracico-sca-candidato-integrado-v1.md](dolor-toracico-sca-candidato-integrado-v1.md), blob b3e76ba9725bf6b815900d97f9a79051a4e00a86.
- R3: [crisis-hiperglucemicas-candidato-integrado-v1.md](crisis-hiperglucemicas-candidato-integrado-v1.md), blob 6c0e956b8a954e3e380d57d6f8f5ccd6d3d1cbb6.
- R4: [sangrado-digestivo-alto-candidato-integrado-v2.md](sangrado-digestivo-alto-candidato-integrado-v2.md), blob ee66d2f2e66dfbfe9b33aa69f69e942d921cdb82.
- R5: [ondansetron-pediatrico-eda-colombia-20261229.md](ondansetron-pediatrico-eda-colombia-20261229.md), blob e872abc8ed3d3e565ab702e8a0ef464dc94c7c97.
- R6: [acetaminofen-liquido-pediatrico-colombia-20261230.md](acetaminofen-liquido-pediatrico-colombia-20261230.md), blob d93a1f8803a48860691a3e0f43150e13f4e1c0bd.
- R7: [sda-ceftriaxona-profilaxis-20261227.md](sda-ceftriaxona-profilaxis-20261227.md), blob bd34e69a13884fe8bc00c4c814bf152c8c8e3545.

## 6. Pendientes concretos

- Confirmar fuente nacional actual de dolor abdominal no traumático; se localizó una guía institucional de 2021 cuyo plazo interno de dos años no permite declararla vigente en 2026. Revisar ruta de referencia de la IPS.
- Conciliar acetaminofén adulto, morfina y fentanilo, ondansetrón adulto y antibióticos por foco, con presentaciones colombianas, restricciones, ajustes y recetas de preparación verificadas. No importar dosis pediátricas ni trasladar profilaxis de cirrosis.
- Acceder a texto completo WSES 2025 apendicitis y a recomendaciones vigentes de NICE NG126, además de guías específicas de colangitis, torsión, diverticulitis y pancreatitis cuando se construyan rutas de tratamiento. La rama actual es de evaluación inicial y derivación, no el tratamiento definitivo.
- Validación por Emiro y pruebas funcionales de la app en HP/iPad antes de activar; sin datos reales ni publicación.
