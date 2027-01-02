# Tuberculosis: candidato integrado de revisión (02/01/2027)

> **Actualización documental 02/01/2027 — H01 superado:** La Resolución 2451/2024, art. 6, limita expresamente su vigencia al 31/12/2024. No se verificó prórroga. Las referencias a sus alternativas son históricas; no activarlas en 2027 sin confirmación normativa y del programa territorial. Véase [BDQ01 y conciliación de bedaquilina](bedaquilina-colombia-20270102.md). El mapa y la matriz originales permanecen como registro histórico pendiente de validación.
Borrador privado para validación médica. No modifica motor, dosis activas ni publicación. Dos identidades verificadas en el inventario de 94, un mapa documental. Las pautas nacionales se contrastan con OMS 2026 y prevención 2024; no se presentan como decisiones ya autorizadas. R/H/Z/E = rifampicina/isoniacida/pirazinamida/etambutol; VO = vía oral; CrCl = depuración de creatinina.
## Entradas
- Consulta externa / Infecciones y exposiciones / Tuberculosis → T01
- Salud territorial / Otros eventos de vigilancia / Tuberculosis → T02

## Flujo clínico, vigilancia y seguimiento
| Nodo | Acción | Siguiente condición | Fuentes |
|---|---|---|---|
| T01 | **Consulta individual**. Tos, fiebre, sudoración nocturna, pérdida de peso, contacto o síntomas extrapulmonares. Valorar signos vitales, saturación, estado neurológico y gravedad. | alarma → T03; estable → T04 | CO, DX |
| T02 | **Salud territorial**. Contacto, búsqueda activa, caso notificado, foco o pérdida de seguimiento. Identificar síntomas, exposición y vulnerabilidad; coordinar atención individual, sin duplicar registros. | alarma → T03; estable → T04 | INS, LEY |
| T03 | **Estabilizar y trasladar**. Hipoxemia, dificultad respiratoria grave, hemoptisis importante, choque, alteración de conciencia, signos meníngeos, falla orgánica o niño gravemente enfermo: ABCDE, oxígeno según necesidad, acceso y remisión urgente con precauciones respiratorias. No esperar PCR o ficha. | remisión urgente → T32 | CO, TX |
| T04 | **Precauciones y clasificación**. Mascarilla quirúrgica al paciente presuntivo pulmonar, separar y ventilar, respirador N95 al trabajador. Considerar TB activa pulmonar/extrapulmonar frente a exposición sin enfermedad; no excluir por duración corta. | pulmonar → T05; extrapulmonar → T08; contacto asintomático → T10 | CO, DX |
| T05 | **Sospecha pulmonar**. Tos y expectoración >15 días en población general; en contactos desde 1 día, en zonas dispersas antes si sospecha. VIH: cualquiera de tos, fiebre, pérdida de peso o sudoración nocturna de cualquier duración. En menores de 15 años considerar tos ≥15 días, fiebre >8 días, pérdida/no ganancia de peso, menor juego o contacto. Diferenciales: neumonía, micosis, neoplasia, enfermedad pulmonar crónica. | obtener muestras → T06; alarma → T03 | CO, DX |
| T06 | **Muestras y métodos**. Esputo de calidad, radiografía de tórax, prueba molecular rápida y cultivo líquido con especie y sensibilidad. CO admite baciloscopia inicial en población general con acceso limitado, pero positiva requiere molecular y negativa con sospecha requiere molecular/cultivo. En vulnerables, VIH, niños o tratamiento previo priorizar molecular/cultivo desde inicio. | resultado → T07; no acceso o muestra inadecuada → T28 | CO, CO24, DX |
| T07 | **Interpretar resultado**. Molecular positiva detecta complejo M. tuberculosis; interpretar resultado traza y antecedente de TB previa con laboratorio; separar resistencia a rifampicina de sensibilidad a isoniazida. Baciloscopia no identifica especie/resistencia. Negativa no excluye en niños, VIH y paucibacilar. Radiografía sola no establece sensibilidad. | confirmada → T12; negativa o indeterminada con sospecha → T09; diagnóstico alternativo sustentado → T29 | CO, DX |
| T08 | **Extrapulmonar**. Adenopatías, derrame pleural, dolor vertebral, síntomas genitourinarios, meningitis o diseminación. Muestra del sitio (líquido, tejido, aspirado) para molecular/cultivo/histología según capacidad; no usar tuberculina como prueba de enfermedad. Evaluar afectación pulmonar concomitante. | grave o meníngea → T03; confirmación → T12; duda o sin acceso → T09 | CO, DX, EXTRA |
| T09 | **Resolver sospecha persistente**. Reevaluar calidad y repetir muestras, referir para cultivo, imagen y muestreo dirigido. VIH puede requerir prueba urinaria de lipoarabinomanano (LAM) y muestras simultáneas según elegibilidad OMS. No descartar por PCR negativa ni exigir microbiología positiva para decisión clínica especializada. | confirmación clínica/laboratorio sustentada → T12; pendiente diagnóstico → T28; alternativo sustentado → T29; alarma → T03 | CO, DX |
| T10 | **Evaluar contacto**. Documentar caso índice, patrón de resistencia, tiempo e intensidad de exposición; priorizar menores de 5 años, personas con VIH e inmunosupresión. Contactos sintomáticos: atención antes de 48 h y toma de muestra en la visita rural si posible. Búsqueda según CO: semana inicial, 6 y 12 meses en sensible; resistente semana inicial, trimestral durante tratamiento índice y semestral 2 años después. | síntomas o sospecha activa → T05; sin síntomas, completar exclusión → T11 | CO, PREV, LEY |
| T11 | **Excluir enfermedad activa**. Evaluación médica, radiografía y pruebas microbiológicas si indicadas. Tuberculina (PPD) o prueba de liberación de interferón gamma (IGRA) evalúan infección, no distinguen enfermedad y no descartan activa. No esperar prueba de infección en grupos elegibles si protocolo permite tras excluir enfermedad. | activa no excluida → T09; activa razonablemente excluida → T25; duda → T28 | CO, PREV, DX |
| T12 | **Notificar y caracterizar caso**. En caso confirmado clínico, laboratorio o nexo según definición INS, notificación semanal 813 y coordinación inmediata con programa; caracterizar pulmonar/extrapulmonar, nuevo/previamente tratado, resistencia y VIH. Control 2026 habilita resultados de sensibilidad aun en sensible. | evaluación basal → T13 | INS, INS26, CO |
| T13 | **Evaluación basal**. Peso exacto, edad, gestación/lactancia, tratamiento previo, medicamentos e interacciones, VIH con consejería, glucemia, hemograma y función renal/hepática según riesgo; valorar visión/agudeza y color para etambutol, nutrición y apoyo social. | clasificar sensibilidad → T14; gravedad sobrevenida → T03 | CO, TX, REN |
| T14 | **Puerta de sensibilidad**. Revisar sensibilidad a rifampicina e isoniazida, cultivo/antibiograma y antecedente terapéutico. Rifampicina sensible no demuestra isoniazida sensible. El esquema empírico del programa no equivale a confirmación de sensibilidad. | sensible o decisión empírica autorizada → T15; resistencia confirmada/sospecha alta → T16; indeterminada sin plan → T28 | CO, CO24, DX |
| T15 | **Plan sensible individual**. Verificar programa, disponibilidad y aplicación vigente de la modificación transitoria de 2024. Identificar edad/peso, sitio, VIH, función renal/hepática y embarazo. No elegir régimen corto automáticamente. | adulto o niño ≥25 kg sin condición especial → T17; niño <25 kg sin condición especial → T18; condiciones especiales → T19 | CO, CO24, TX, REP |
| T16 | **Farmacorresistencia**. Resistencia rifampicina, isoniazida o patrón complejo: remisión coordinada a equipo experto/comité, pruebas adicionales (fluoroquinolonas y otras según patrón); preservar control de infección. OMS 2026 incluye BDLC para pre-XDR pulmonar no grave y desaconseja ese esquema en enfermedad grave. No iniciar, añadir o sustituir fármaco aislado por cuenta propia. | referencia especializada → T31 | CO, CO24, TX, DR |
| T17 | **Pauta adulta nacional**. Referencia 227 tabla 28: tetraconjugado rifampicina/isoniacida/pirazinamida/etambutol 150/75/400/275 mg, VO, 2/3/4 tabletas por bandas 25–39/40–54/≥55 kg; continuación RH 150/75 mg, mismas bandas, 112 dosis. Fase intensiva base 56 dosis lunes a sábado; 2451 modifica transitoriamente a 48. Confirmar vigencia operativa y sensibilidad. | plan comprobado → T20; conflicto o falta suministro → T28 | CO, CO24 |
| T18 | **Pauta pediátrica nacional**. Referencia 227 tabla 29: dispersables RHZ 75/50/150 mg y RH 75/50 mg; E 100 mg. Bandas 4–7/8–11/12–15/16–20/21–24 kg: RHZ y RH 1/2/3/4/4 tabletas; E 1/2/3/4/5. VO, base 56/112 dosis. <4 kg, límites de peso, régimen corto y modificación 2024 requieren confirmación individual. | plan comprobado → T20; conflicto o falta suministro → T28 | CO, CO24, PED, REP |
| T19 | **Condiciones especiales**. Meníngea/ósea 227: 2 meses RHZE + 10 RH; meníngea corticoide gradual 6–8 semanas por especialista. Gestación, VIH, miliar, renal, hepática y desnutrición requieren plan específico. CrCl <30 mL/min modifica intervalo Z/E, no R/H en 227; diálisis después de sesión. En VIH resolver interacciones y plazos de antirretrovirales con equipo experto. | plan especializado confirmado → T20; necesita referencia → T31; alarma → T03 | CO, EXTRA, REN, VIH, VIHM |
| T20 | **Puerta de entrega y adherencia**. Verificar esquema completo, presentación, dosis según peso actual, vía oral y duración, revisión interacciones, supervisión del tratamiento y controles. Programa debe asegurar suministro ininterrumpido; inicio oportuno tras confirmación (meta nacional 24 h). No improvisar sustituciones. | plan y acceso garantizados → T21; falta plan o insumos → T28 | CO, CO24, LEY |
| T21 | **Controles durante tratamiento**. Medicina general diagnóstico y cada 2 meses en sensible; enfermería mensual, toma supervisada según acuerdo, peso y tolerancia. Control bacteriológico al menos cada 2 meses, cultivo si diagnóstico por cultivo. No usar PCR para declarar curación. Aislamiento pulmonar: CO exige después de 15 días sensible o 30 resistente, además 3 muestras negativas en días distintos (una matutina), mejoría y tratamiento observado; no liberar automáticamente. | toxicidad → T22; control fase intensiva → T23; fin del esquema completo, incluida continuación → T24; alarma → T03 | CO, TX |
| T22 | **Toxicidad y fracaso**. Ictericia, vómito persistente, dolor hepático, alteración visual, rash grave, neuropatía: evaluación inmediata según gravedad. OMS: ALT >3 veces límite con síntomas o >5 sin síntomas exige suspensión hepatotóxicos y revisión urgente; no reiniciar monoterapia aislada. Revalorar resistencia si persistencia/fracaso. | grave → T03; especialista → T31 | CO, HEP, REN, TX |
| T23 | **Cambio a continuación**. No solo por calendario: revisar número de dosis, evolución y control bacteriológico. Si baciloscopia positiva al final de intensiva, CO indica revisar cultivo inicial, nueva molecular y cultivo líquido; mantener intensiva hasta perfil con equipo tratante. Si baciloscopia positiva pero cultivo negativo y mejoría, puede cambiarse tras evaluar resistencia y clínica; no automatizar. | criterios cumplidos → T34; persistencia o duda → T31 | CO, CO24, TX |
| T24 | **Resultado del tratamiento**. Registrar resultado por criterios bacteriológicos y clínicos del programa, distinguir curado, tratamiento completado, fracaso o pérdida de seguimiento. Plan de control a 6 meses; mantener evaluación respiratoria si secuelas. | criterios completos → T30; fracaso/pérdida → T31 | CO, INS, TX |
| T25 | **Elegibilidad preventiva**. Solo si enfermedad activa excluida y riesgo/indicación sustentada. Revisar edad, peso, embarazo, función hepática, VIH, interacciones y resistencia del índice. | índice sensible o riesgo habitual → T26; índice resistente o patrón incierto → T27; no elegible, seguimiento → T29 | CO, PREV, PD |
| T26 | **Tratamiento preventivo sensible**. Referencia 227 tabla 34: isoniacida VO 6 meses, adulto 5 mg/kg/día, niño 10 (7–15), máximo 300 mg, >30 kg dosis adulto; 3 meses isoniacida/rifapentina semanal 12 dosis, máximo 900 mg cada una, inicialmente VIH. Confirmar pauta nacional actual, interacciones y piridoxina cuando riesgo. | plan preventivo verificado → T35; duda o contraindicación → T28 | CO, PREV, PD |
| T27 | **Contacto de TB resistente**. OMS 2024 recomienda levofloxacina diaria 6 meses en contactos MDR/RR tras excluir enfermedad y revisar sensibilidad del caso índice, con seguimiento; no trasladar automáticamente a Colombia. Coordinar especialista/programa. | referencia → T31 | PREV, PREVDR, CO |
| T28 | **Estudio/plan pendiente**. No dar alta definitiva sin cita y responsable: gestionar muestras, resultado, acceso, medicamentos y referencia; mantener precauciones si presunción pulmonar. Si empeora, urgencias. | seguimiento activo → T33; alarma → T32 | CO, LEY, DX |
| T29 | **Alternativo o sin indicación preventiva**. Documentar por qué se descartó enfermedad o no procede tratamiento preventivo, revisar contactos y riesgo, instrucciones de retorno y seguimiento. No usar resultado aislado negativo como alta. | control programado → T33 | CO, PREV, DX |
| T30 | **Cierre con seguimiento**. Verificar que el tratamiento activo o preventivo se completó según su rama, resultado registrado, próximos controles y educación. No confundir inicio, entrega o notificación con curación; control posratamiento y manejo de secuelas. | seguimiento programado → T33 | CO, INS, PREV |
| T31 | **Referencia coordinada**. Entrega clínica y bacteriológica, tratamiento/medicación actual, precauciones respiratorias, contacto receptor. No equivale a egreso del programa; verificar recepción. |  | CO, INS, TX |
| T32 | **Urgencia remitida**. Traslado prioritario tras estabilización posible, comunicación clínica y medidas de control; no demorar por trámite de vigilancia. |  | CO, LEY, TX |
| T33 | **Seguimiento activo**. Registrar responsable, fecha, gestión de contactos, criterios de retorno y resultados pendientes; reabrir evaluación si aparecen síntomas. Cierre clínico separado de notificación y seguimiento. |  | CO, INS, PREV |
| T34 | **Fase de continuación**. Administrar rifampicina/isoniacida por vía oral según pauta nacional confirmada; registrar dosis y controles hasta finalizar. Revisar semanalmente incidencias, peso y abastecimiento. En caso de intolerancia o sospecha de fracaso, reevaluar sin sustituir fármacos aislados. | control → T21; toxicidad o persistencia → T22 | CO, CO24, TX |
| T35 | **Seguimiento preventivo**. Control mensual de adherencia, síntomas de TB activa, toxicidad e interacciones; si sospecha de activa, suspender decisión preventiva y estudiar. Registrar número de dosis completadas conforme a pauta validada. | completado y sin enfermedad → T30; síntomas nuevos → T05; toxicidad o dudas → T28 | CO, PREV, PD |

## Tarjetas farmacológicas documentales
### C01 · Dosis diaria por kg ≥25 kg
R 10 (8–12), H 5 (4–6), Z 25 (20–30), E 15 (15–20) mg/kg, VO; máximos R600/H300 mg/día según tabla 26.
**Restricción:** No calcular por duplicado con dosis fija; discrepancia entre mg/kg y bandas, ajuste individual.
Fuentes: CO

### C02 · Dosis diaria por kg <25 kg
R15 (10–20), H10 (7–15), Z35 (30–40), E20 (15–25) mg/kg VO; máximos R600/H300 mg/día.
**Restricción:** <4 kg sin banda, exactamente 25 kg tabla 26; no redondear a ojo ni triturar presentación no aprobada.
Fuentes: CO

### C03 · Alternativas transitorias 2451
Tabla 28, 48 dosis lunes a sábado: RH150/75 + E400 + Z400, tabletas por tres bandas respectivamente (2,2,2), (3,2,3), (4,3,4).
**Restricción:** No aplicar fuera de condición de escasez sin confirmar instrucción actual del programa; no confundir E400 con E275.
Fuentes: CO24

### C04 · Alternativa 3 transitoria
RH150/75 + Z400, 2/3/4 de cada uno; omisión de E solo con sensibilidad R y H demostrada, o alternativa con quinolona cuando desconocida bajo programa. Art.1 documenta levofloxacina 500/750/1000 mg/día o moxifloxacina 400 mg/día.
**Restricción:** No añadir quinolona por un resultado aislado ni omitir E por R sensible; preferencia y retiro según sensibilidad/disponibilidad, revisar QT/renal y programa.
Fuentes: CO24

### C05 · Preventivo 6H / 3HP
H diario según tabla 34. H semanal edad 2–11:25 mg/kg; texto >12:15 mg/kg; máximo900. Rifapentina semanal 300/450/600/750/900 mg por bandas 10–14/14,1–25/25,1–32/32,1–50/>50 kg. 12 dosis.
**Restricción:** Edad exacta 12 y peso <10 no resueltos por tabla; no interpolar; 1HP, 3HR, 4R no se activan por guía OMS sin reconciliación nacional.
Fuentes: CO, PREV, PD

### C06 · Esquemas cortos OMS
Pediatría 3 meses–16 años con enfermedad no grave: 2HRZ(E)/2HR; adulto/adolescente ≥12 años seleccionado: 2HPMZ/2HPM (P rifapentina, M moxifloxacina).
**Restricción:** OMS informe 2026 registra uso del esquema pediátrico en Colombia en 2025; no del HPMZ en listado de países. Falta documento operativo nacional específico; no igualar 48 dosis transitorias a 4 meses totales.
Fuentes: PED, PEDERR, ADULT4, PED4, REP, TX

### C07 · Hepática y renal
CO tabla 16, CrCl <30: Z/E tres veces por semana, R/H usual; tras hemodiálisis. En hepatopatía ajustar por especialista; OMS toxicidad hepática: ALT >3 con síntomas o >5 asintomática.
**Restricción:** Exacto 30 no cubierto literalmente por columnas < y >; no aplicar tetraconjugado diario ni reiniciar sin plan. Confirmar concentraciones y régimen de reintroducción.
Fuentes: CO, REN, HEP

### C08 · Coinfección VIH y embarazo
Coordinar antirretrovirales con especialista; 227 capítulo 4.4.2: CD4 <50 dentro de 2 semanas, ≥50 entre 2–8; anexo 4 pide primeras dos semanas. OMS ≤2 semanas en sensible independientemente CD4; meningitis 4–8 semanas OMS frente a considerar después de 8 en 227.
**Restricción:** No automatizar fecha de inicio; preservar tratamiento VIH y TB, interacción con rifamicinas; gestante con resistencia requiere equipo experto, evitar estreptomicina.
Fuentes: CO, VIH, VIHM, TX

## Discrepancias para resolver antes de activar
| ID | Tema | Barrera | Fuentes |
|---|---|---|---|
| H01 | Vigencia transitoria | 2451/2024 sigue listada como transitoria hasta suministro suficiente; búsqueda de acto posterior no confirmó fecha de cese. No inferir por fecha o disponibilidad de una farmacia. | CO24 |
| H02 | Fase intensiva | 56 dosis de base vs 48 dosis de 2451; conservar ambas como documentos, no seleccionar por calendario automático. | CO, CO24 |
| H03 | Pediatría y peso | Título tabla 28 >25 frente a texto tabla 26 ≥25 y tabla 28 inicia 25; tabla 29 llega a 24, sin <4 kg. Revisión fracciones y menores extremos. | CO |
| H04 | Concentraciones | RH150/75 no equivalente a RH150/150; 227 permite segunda en continuación 30–39 kg según nota. RHZ pediátrico no reemplaza RHZE adulto. | CO, CO24 |
| H05 | Escasez y E | 2451 restringe omisión de E con H y R sensibles demostradas, o alternativa específica con quinolona por patrón desconocido. No usar como pauta habitual. | CO24 |
| H06 | Dosis y bandas | Tabla 28 a 25 kg: R300=12, H150=6, Z800=32, E550=22 mg/kg; Z/E exceden rango tabla 26. Reconciliar bandas, no recalcular silenciosamente. | CO |
| H07 | Diagnóstico inicial | CO baciloscopia inicial transitoria general vs OMS molecular inicial; asegurar derivación para molecular/cultivo, no resolver por disponibilidad solamente. | CO, DX |
| H08 | Diagnóstico 2026 | OMS 2026 incorpora categorías de diagnóstico molecular periférico, hisopo lingual y muestras agrupadas con condiciones; falta verificar adopción/productos/algoritmos de laboratorio nacionales. | DX |
| H09 | Resistencia | R sensible no garantiza H sensible; prueba de sensibilidad y antecedentes cambian esquema. Molecular negativa no descarta. | CO, CO24, DX |
| H10 | Vigilancia | Protocolo localizado v6 2022; 2026 actualiza categoría diseminada y sensibilidad, alcohol/drogas/tabaco. Ficha pública 2019 no acredita esquema de campos vigente. | INS, INS26, F813 |
| H11 | Contacto | Diferenciar infección de enfermedad; PPD/IGRA no diagnostican activa. No iniciar prevención ante enfermedad no excluida. | CO, PREV, DX |
| H12 | Prevención resistente | OMS 2024 levofloxacina seis meses, no confirmada pauta nacional operativa; verificar sensibilidad del índice y especialista. | PREVDR, CO |
| H13 | Prevención corta | Tabla 34 3HP inicialmente VIH; OMS más opciones. Verificar acceso nacional actual a rifapentina, edades 12 exacta y <10 kg, interacciones, embarazo y dosificación. | CO, PREV, PD |
| H14 | Pediatría corta | OMS informe mundial 2026 lista Colombia entre usuarios 2HRZ(E)/2HR en 2025; no atribuir ausencia de implementación. Falta norma/instrucción con elegibilidad y disponibilidad. | REP, PED, PEDERR |
| H15 | Adulto corto | OMS HPMZ/HPM ≥12 y manuales >40 vs ≥40 kg, CD4 >100 vs no <100; Colombia no figura en listado de uso de 2025. Resolver límites exactos con protocolo nacional, no inferir prohibición. | REP, ADULT4, PED4 |
| H16 | VIH y meningitis | 227 capítulo 4.4.2 difiere de anexo 4 y OMS sobre plazo ART y meningitis; resolver con guía VIH vigente y equipo experto antes de programar. | CO, VIH, VIHM |
| H17 | Extrapulmonar | Meníngea/ósea 227 12 meses, miliar descartar SNC; OMS permite determinadas variantes bajo especialistas. No asignar duración por nombre sin sitio. | CO, EXTRA, TX |
| H18 | Función renal | Tabla 16 columnas <30 y >30, exacto30 sin regla, evaluar depuración; H/R usual, Z/E modificación intervalo. Revisar monografías y diálisis, piridoxina. | CO, REN |
| H19 | Hepatotoxicidad | Revisar umbrales, manejo y reintroducción por fármaco; no resumir como suspender todos indefinidamente ni reintroducir en domicilio sin evaluación. | CO, HEP, REN |
| H20 | Aislamiento | 227 ruptura aislamiento sensible después 15 días, resistente 30, además tres muestras negativas en días distintos, mejoría y supervisión. No liberar por fecha ni extrapolar a todo contacto. | CO |
| H21 | Resistencia 2026 | OMS segunda edición tratamiento incluye pre-XDR no grave con BDLC y no en grave; falta reconciliar criterios, evidencia, fármacos y programa colombiano; no activar esquemas. | TX, DR |
| H22 | Protección acceso | Ley 2616/2026 garantiza acceso y atención sin barreras; no sustituye lineamiento posológico ni confirma stock. | LEY, CO |

## Referencias primarias consultadas el 02/01/2027
- CO: [Resolución 227/2020, capítulos 1, 3–5, 7, 9 y anexo 4 tablas 26–34; texto compilado](https://normograma.supersalud.gov.co/compilacion/docs/resolucion_minsaludps_0227_2020.htm)
- CO24: [Resolución 2451/2024, artículo 1, alternativas transitorias y parágrafo](https://normograma.supersalud.gov.co/compilacion/docs/resolucion_minsaludps_2451_2024.htm)
- LEY: [Ley 2616 de 2026, garantía de atención infantil, prevención, diagnóstico y tratamiento](https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_2616_2026.htm)
- INS: [INS, protocolo 813 v6, 22-03-2022, tablas 2 y notificación, pp.12–17](https://www.ins.gov.co/buscador-eventos/Lineamientos/Pro_Tuberculosis%202022.pdf)
- INS26: [INS, actualizaciones de Sivigila 4.0 2026, evento 813, p.11](https://portalsivigila.ins.gov.co/Publicaciones/Distribuci%C3%B3n%20de%20actualizaciones%20Sivigila_4.0_2026%20061026.pdf#page=11)
- F813: [INS, ficha 813 versión pública localizada 2019; no usar como esquema de datos 2026](https://www.ins.gov.co/buscador/Lineamientos/813_Tuberculosis_2019.pdf)
- DX: [OMS módulo 3 diagnóstico, segunda edición 03-11-2026](https://www.who.int/publications/i/item/9789240125421)
- TX: [OMS módulo 4 tratamiento, segunda edición 25-09-2026](https://www.who.int/publications/i/item/9789240125124)
- DR: [OMS actualización 30-09-2026: pre-XDR y manejo paliativo](https://www.who.int/news/item/30-09-2026-who-updates-guidelines-on-drug-resistant-tuberculosis-and-palliative-care)
- PREV: [OMS módulo 1 prevención, segunda edición 09-09-2024](https://www.who.int/publications/i/item/9789240096196)
- PD: [OMS guía operacional prevención, dosificaciones y piridoxina](https://tbksp.who.int/en/node/2067)
- PREVDR: [OMS 2024 recomendación preventiva levofloxacina 6 meses contacto MDR/RR](https://www.who.int/news/item/09-09-2024-who-releases-updated-guidelines-on-tuberculosis-preventive-treatment)
- PED: [OMS regimen pediátrico corto, SHINE y criterios no grave](https://tbksp.who.int/en/node/3022)
- PEDERR: [OMS corrigendum módulo 5, recuadro 5.3](https://cdn.who.int/media/docs/default-source/hq-tuberculosis/publications-2023/978-92-4-004683-2.pdf)
- ADULT4: [OMS manual módulo 4, tratamiento HPMZ/HPM y elegibilidad](https://tbksp.who.int/en/node/3021)
- PED4: [OMS manual pediátrico, 4 meses HPMZ/HPM y límites](https://hth-ksp.who.int/tb/operational-handbooks/children-and-adolescents/module-5-management-of-tuberculosis-in-children-and-adolescents/content?id=2129)
- REP: [OMS informe mundial 2026, §2.3, datos al 25-08-2026, uso de esquemas cortos](https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2026/tb-diagnosis-and-treatment/2-3-tb-treatment-coverage-outcomes)
- EXTRA: [OMS módulo 4, tratamiento extrapulmonar](https://tbksp.who.int/en/node/3024)
- VIH: [OMS módulo 6, tratamiento VIH/TB, inicio de antirretrovirales](https://tbksp.who.int/en/node/2778)
- VIHM: [OMS módulo 6 segunda edición, p.57, meningitis](https://tbksp.who.int/sites/default/files/2025-10/9789240111967-eng.pdf#page=57)
- HEP: [OMS manual pediátrico monitorización, umbrales hepatotoxicidad](https://tbksp.who.int/en/node/2178)
- REN: [OMS manual módulo 4, situaciones especiales](https://tbksp.who.int/en/node/3025)

## Límites
Se consultaron textos oficiales y secciones accesibles; no se acredita que se hayan revisado todas las 512 páginas de la nueva guía OMS ni todas las circulares territoriales. El programa territorial debe confirmar esquema transitorio y corto, disponibilidad, formulaciones, cadena de muestras y seguimiento. Reconciliar rifampicina, isoniacida, pirazinamida, etambutol, combinaciones y rifapentina en lotes separados; no se declara ruta cerrada ni se modifica tratamiento asistencial. No hay pruebas con pacientes reales.
