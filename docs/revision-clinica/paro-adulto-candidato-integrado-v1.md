# Paro cardiorrespiratorio adulto — candidato v1: cuatro ritmos diferenciados

30/12/2026 Colombia. Base 40a48f1ced71fc1a67cf6485fec6a28839774c1c. **Borrador privado para revisión médica, no orden ni protocolo asistencial aprobado.** Una identidad existente: Urgencias / Cardiovascular / Paro cardiorrespiratorio (paro); no añade ruta. Cuatro subflujogramas con entradas distintas, no cuatro identidades nuevas: asistolia, actividad eléctrica sin pulso (AESP), fibrilación ventricular (FV) y taquicardia ventricular sin pulso (TVSP). Comparten soporte y reevaluación, no tratamiento de arritmia con pulso. Adulto no gestante, no traumático; protocolos específicos de pediatría, gestación, trauma, hipotermia accidental, intoxicación y otras causas especiales no se sustituyen por este mapa. La reanimación real no depende de abrir la app ni de responder formularios.

## Fuentes primarias, consultadas el 30/12/2026

- AHA 2025 [Part 7 Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support), reconocimiento y calidad; [Part 9 Adult ALS](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support), DOI 10.1161/CIR.0000000000001376, §§6–14, Fig. 2 [algoritmo adulto](https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-CA-250527.pdf). La estructura siguiente es propia y distingue ritmos a petición del usuario; no reproduce el gráfico de AHA.
- ERC 2025 [Adult ALS](https://www.erc.edu/media/vedoa2ga/gl2025-05-als-e.pdf), Resuscitation 215:110769, pp.5–9,18–19,29–30: acceso, equipo, fármacos, ritmo ambiguo, limitación de recursos; contraste, no combinación de esquemas.
- AHA 2025 [Part 11 Post-Cardiac Arrest Care](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/post-cardiac-arrest-care), [algoritmo posparo](https://cpr.heart.org/en/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-PCAC-250527.pdf). Metas de referencia y continuidad, no alta.
- Colombia [Triage, MinSalud](https://www.minsalud.gov.co/salud/prestacion-servicios/Paginas/triage.aspx): I implica atención inmediata. [Resolución 3100/2019](https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%203100%20de%202019.pdf), pp.69–72, carro de paro, personal y dotación según servicio; [Res. 2080/2026, art.1 y considerandos](https://normograma.supersalud.gov.co/compilacion/docs/resolucion_minsaludps_2080_2026.htm) revocó 1732 y confirmó continuidad de 3100 y sus modificatorias. No es guía clínica ni prueba de equipo, existencias o competencias de una IPS concreta. No se recuperó guía asistencial nacional específica actual de los cuatro ritmos en este lote; no se presume inexistencia.
- Reutiliza ADR-01–06 de [adrenalina](adrenalina-revision-parcial.md) con CUM identificados; preparación/acto final no verificados. [Arritmias con pulso](arritmias-candidato-integrado-v1.md) excluye paro; su referencia de amiodarona extranjera no verifica la administración de paro de ningún titular colombiano.

## Entrada común y transferencia de submapa

| ID | Evaluación/acción propuesta | Siguiente |
|---|---|---|
| PC01 | Persona adulta sin respuesta, respiración ausente o agónica: activar código y pedir ayuda; personal sanitario comprueba pulso hasta 10 s. Si no es inequívoco, tratar como paro. No esperar a ECG, laboratorio ni app. | PC02 si ausencia/duda de pulso; PC03 si pulso inequívoco. |
| PC02 | Compresiones y ventilación; pedir oxígeno, balón-mascarilla y DEA o desfibrilador manual. Distribuir tareas, activar apoyo/red de referencia, registrar tiempos reales. | PC04. |
| PC03 | Con pulso: evaluar respiración y perfusión; si ausente/ineficaz, soporte ventilatorio y reevaluar. Si arritmia con pulso, usar su ruta específica; si pierde pulso volver a entrada. No aplicar bolo de paro en paciente con pulso. | PC01 si pérdida de pulso; PC26 para entrega fuera de ruta si conserva pulso. |
| PC04 | Determinar capacidad: manual solo con operador entrenado, DEA siguiendo avisos si disponible; no diagnosticar asistolia versus AESP solo por «descarga no indicada» del DEA. No suspender RCP por falta de monitor. | PC05 si manual y señal interpretable; PC06 si DEA; PC07 si sin dispositivo o señal no interpretable. |
| PC05 | Interpretación rápida en pausa mínima: confirmar calidad de señal, conexiones, electrodos, derivación y ganancia si línea plana/artefacto, sin prolongar pausa. | PC08 si asistolia confirmada; PC11 si organizado sin pulso; PC14 si FV; PC16 si TVSP; PC07 si incierto; PC22 si circulación confirmada. |
| PC06 | DEA: descarga indicada o no indicada según dispositivo; continuar RCP inmediatamente tras análisis/descarga sin pulse-check rutinario tras choque. Si llega manual competente, pasar a él durante ciclo. | PC17 si descarga indicada; PC19 si no indicada sin pulso; PC07 si fallo; PC22 si circulación confirmada. |
| PC07 | Continuar soporte, obtener dispositivo/operador y señal; si duda FV fina frente a asistolia, ERC 2025 p.18 contempla choque por ALS competente o cambiar a DEA si no distingue con rapidez. No etiquetar automáticamente ritmo incierto como asistolia ni indicar choque desde la app. | PC04 al recuperar capacidad; PC19 mientras no se determina; PC22 si circulación confirmada. |

### Subflujograma A — asistolia

| ID | Evaluación/acción propuesta | Siguiente |
|---|---|---|
| PC08 | Asistolia corroborada en señal válida: ritmo no desfibrilable. No descarga para asistolia confirmada; no marcapasos rutinario ni atropina de bradicardia. | PC09. |
| PC09 | Durante el ciclo de RCP de aproximadamente 2 min, aplicar soporte común descrito en PC19–PC20 y priorizar acceso para adrenalina precoz según protocolo profesional; preparación verificada por producto. No esperar a un choque ni usar vía de anafilaxia. | PC10. |
| PC10 | Revisión breve de ritmo, signos de circulación y causas; si persiste asistolia, continuar soporte y reevaluar. No certificar muerte por trazado aislado. | PC08 si sigue asistolia; PC11 si AESP; PC14 si FV; PC16 si TVSP; PC07 si incierto; PC22 si circulación confirmada; PC25 si procede deliberación médica. |

### Subflujograma B — actividad eléctrica sin pulso (AESP)

| ID | Evaluación/acción propuesta | Siguiente |
|---|---|---|
| PC11 | Actividad eléctrica organizada sin pulso efectivo: AESP. No confundir trazado organizado con circulación recuperada ni con taquicardia que requiere cardioversión sincronizada. | PC12. |
| PC12 | Durante el ciclo de RCP de aproximadamente 2 min, aplicar soporte común descrito en PC19–PC20, acceso y adrenalina precoz; investigar en paralelo causas reversibles según contexto. POCUS solo con competencia y sin pausas adicionales; no diagnosticar TEP exclusivamente por dilatación de VD. | PC13. |
| PC13 | Reevaluar señal y perfusión en pausa breve; tratar etiología identificada según ruta especial y capacidades. No descarga para AESP confirmada. | PC11 si persiste AESP; PC08 si asistolia; PC14 si FV; PC16 si TVSP; PC07 si incierto; PC22 si circulación confirmada; PC25 si procede deliberación médica. |

### Subflujograma C — fibrilación ventricular

| ID | Evaluación/acción propuesta | Siguiente |
|---|---|---|
| PC14 | FV reconocida por operador competente, incluso de baja amplitud. Ritmo desfibrilable: priorizar descarga no sincronizada, no cardioversión de paciente con pulso. | PC15. |
| PC15 | FV con equipo funcional: seguir modo y energía del equipo/protocolo seleccionado; si no funciona, RCP y buscar otro equipo. No demorar choque por acceso venoso o medicación. | PC17 si disponible; PC07 si no. |

### Subflujograma D — taquicardia ventricular sin pulso

| ID | Evaluación/acción propuesta | Siguiente |
|---|---|---|
| PC16 | TV ventricular sin pulso efectivo: descarga no sincronizada como FV; no usar adenosina ni secuencia de TV estable con pulso. Si hay pulso inequívoco, salir de paro y reevaluar (TV polimórfica sostenida tiene su propia indicación de descarga). | PC17 si sin pulso y equipo; PC07 si sin equipo; PC03 si pulso confirmado antes de descargar. |

### Soporte transversal y reevaluación

| ID | Evaluación/acción propuesta | Siguiente |
|---|---|---|
| PC17 | Descarga según DEA o manual competente, seguridad del equipo y mínima interrupción. Reanudar compresiones enseguida; registrar número real de descargas y ritmo. | PC18. |
| PC18 | Durante ciclo posterior valorar acceso y momento de fármacos según esquema elegido y dosis previas. AHA figura 2 adrenalina después de segunda descarga fallida; ERC después de tercera. No sumar protocolos ni reiniciar contadores por cambio de ritmo. Antiarrítmico solo ante FV/TVSP refractaria y protocolo/producto verificados. | PC19. |
| PC19 | Soporte común concurrente: compresiones, ventilación, vía IV primero; IO si IV no factible o falla y hay equipo/competencia. Sin acceso: mantener RCP, solicitar apoyo, no improvisar vía IM, SC, endotraqueal ni intracardíaca. | PC20. |
| PC20 | Cada ciclo aproximadamente 2 min: relevo/reevaluación de calidad, corregir ventilación y buscar causas sin interrumpir. Capnografía si disponible y competencia; si baja/descendente revisar técnica, no suspender por ETCO2 bajo. | PC21. |
| PC21 | Evaluación del ritmo breve y pulso si organizado/signos de ROSC. No confundir movimiento durante compresiones o alza aislada de ETCO2 con ROSC confirmado. | PC05 si manual; PC06 si DEA; PC07 si equipo insuficiente; PC22 si circulación confirmada; PC25 si procede deliberación médica. |
| PC22 | Circulación espontánea confirmada clínicamente, valorar vía aérea, oxigenación, ventilación, TA/perfusión y nivel de conciencia; reevaluación continua. | PC23; PC01 si nuevo paro. |
| PC23 | Buscar etiología/complicaciones posparo y ECG 12 derivaciones si disponible sin demorar transferencia; valorar necesidad de coronariografía/soporte especializado, control de temperatura y crisis convulsivas. | PC24. |
| PC24 | Remisión coordinada a centro con cuidados críticos / intervención etiológica según necesidad; continuar vigilancia, oxígeno/hemodinamia, manejo de recurrencia y entrega de registro. No alta por ROSC. | PC26; PC01 si recurrencia. |
| PC25 | Si no ROSC y se plantea finalizar, valoración médica multidimensional, causas especiales, contexto, protocolo y marco local; ninguna regla prehospitalaria extranjera se aplica automáticamente a paro intrahospitalario. No reloj de suspensión ni decisión automática por asistolia, ETCO2, POCUS o ausencia de insumos. | PC19 si se continúa; PC26 si decisión profesional formal documentada; PC22 si ROSC. |
| PC26 | Registro/entrega al receptor del estado, ritmos, descargas, tratamientos realmente administrados, concentraciones, tiempos, respuesta, etiología sospechada, recursos faltantes; cierre solo documental. | Fin documental. |

## Hallazgos y decisiones (texto actual: borrador paro de index.html, 5 apartados; la versión no se cambia)

| ID | Criterio / riesgo en texto actual | Corrección candidata, fuente y decisión |
|---|---|---|
| PCI01 | Valoración no define pulso dudoso ni respiración agónica. | No esperar a ECG; comprobar brevemente en personal sanitario y activar RCP si duda. AHA BLS. Confirmar código local. |
| PCI02 | Decisión binaria sin controles de señal. | PC04–07 separan manual/DEA y artefacto; ERC p.18 permite choque en duda de FV fina por experto, no automatizar. |
| PCI03 | Sin pulso frente a arritmia con pulso no protegido. | No aplicar bolo de paro en paciente con pulso; enlace a candidato de arritmia. |
| PCI04 | Agrupa asistolia/AESP. | PC08–10 y PC11–13 independientes, comparten tratamiento no desfibrilable. No descarga para asistolia/AESP confirmadas. AHA Fig.2, §8 desaconseja pacing rutinario del paro. |
| PCI05 | Agrupa FV y TVSP, no delimita modo. | PC14–16, descarga no sincronizada si ausencia de pulso y ritmo desfibrilable. No usar cardioversión sincronizada de paciente con pulso. |
| PCI06 | Compresión «de calidad» sin parámetros. | AHA BLS/Fig.2: ritmo de 100–120/min, profundidad 5–6 cm, permitir retorno torácico; relevo cerca de 2 min, 30:2 sin vía avanzada; con avanzada 10 ventilaciones/min sin pausa. Vigilar ascenso torácico, no hiperventilar. Referencia, no temporizador ejecutable. |
| PCI07 | Desfibrilación sin dispositivo/energía. | AHA Fig.2 bifásica recomendación fabricante (p. ej. 120–200 J inicial), si desconocida máxima disponible; siguientes igual o considerar mayor, monofásica 360 J. ERC pp.7–8 distingue forma de onda. No energía universal ni ajuste automático; IPS debe identificar equipo. |
| PCI08 | No se explicita IV primero. | AHA §9 IV clase 1 A, IO si falla/no factible 2a A; ERC p.8 contempla IO tras dos intentos no rápidos. No retrasar compresiones/choque. Sin acceso no usar vías improvisadas. |
| PCI09 | Adrenalina intervalo presente pero oportunidad incompleta. | AHA §10 1 mg IV/IO cada 3–5 min (2a B-R), no desfibrilable tan pronto factible (2a B-NR), shockable después de intentos iniciales fallidos (Fig.2 segundo); ERC p.8 tercera descarga. No sumar esquemas; no dosis altas rutinarias ni sustitución con vasopresina. |
| PCI10 | Preparación pendiente. Riesgo confundir 1 mg/mL con 0,1 mg/mL o sal/base y dosis de anafilaxia. | ADR-01–06: cinco expedientes, 23 CUM activos nominales, 1 mg/mL; no stock/IO autorizada ni inserto final. No generar volumen/dilución ni pauta IM de sustitución; cotejar producto y preparación con farmacia. |
| PCI11 | Amiodarona/lidocaína sin contexto y sin presentación/dilución. | AHA §11 2b B-R solo FV/TVSP resistentes a descargas; Fig.2 amiodarona 300 mg y segunda 150 mg IV/IO; lidocaína 1–1,5 mg/kg y segunda 0,5–0,75 mg/kg IV/IO. ERC p.8 300/150 después de 3/5 descargas; lidocaína alternativa 100/50 mg IV. No administrar ambos de rutina ni combinar esquemas. Fichas colombianas y preparación, límites acumulados e intervalos por producto sin verificar; requieren lote específico. |
| PCI12 | Refractaria sin estrategia local. | AHA §7 utilidad de cambio de vector/doble secuencial no establecida (2b B-R). No recomendar improvisar segunda máquina, descargas apiladas o ECPR en IPS sin programa. |
| PCI13 | Vía aérea/ETCO2 ausentes. | AHA §14: balón-mascarilla o vía avanzada según competencia; no intubación que retrase RCP/choque, capnografía de onda continua para confirmar tubo. ERC p.8 si fuga y ventilación ineficaz con supraglótico, volver a 30:2. Sin equipo no simular confirmación. |
| PCI14 | Causas reversibles genéricas. | AHA Fig.2: pérdida de volumen, déficit de oxígeno, acidosis, alteraciones del potasio, hipotermia, neumotórax a tensión, taponamiento, tóxicos, trombosis pulmonar/coronaria. Revisar historia, examen y pruebas disponibles sin demorar soporte. No prescribir fármaco por etiqueta «H/T» sin evidencia de etiología. |
| PCI15 | No se delimitan coadyuvantes. | AHA §11 calcio, bicarbonato y magnesio rutinarios clase 3 sin beneficio B-R. Excepciones específicas (p. ej. hiperK, intoxicación, torsades) requieren protocolo propio; ERC p.8 líquidos si hipovolemia, no bolos rutinarios. No automatizar tratamiento etiológico. |
| PCI16 | Sin criterios de monitorización/ROSC. | AHA §12 ETCO2 ascenso abrupto/onda arterial orientan, comprobar circulación; POCUS beneficio incierto, evitar pausas. ERC p.9 no usar dilatación VD aislada para TEP ni ETCO2 bajo aislado para terminar. No decisión por sensor. |
| PCI17 | Posparo sin metas ni continuidad. | AHA Part11 y algoritmo: inicialmente oxígeno alto hasta medición fiable, luego SpO2 90–98%, PaCO2 35–45 si procede, PAM ≥65; ERC figura2 SpO2 94–98%. No mezclar metas, no inferir ventilador/gases disponibles. ECG, etiología, revaluación y transferencia; no alta por ROSC. |
| PCI18 | Sin destino y criterio de suspensión. | AHA §13 TOR prehospitalaria específica a jurisdicción/población; no aplicar a intrahospitalario, sobredosis o trauma. ETCO2 ≤10 después de 20 min con tubo es solo componente eventual, no regla de terminación; en no intubado no usar corte. No reloj de suspensión. |
| PCI19 | Recursos/traslado no detallados. | Res.3100/2019 con modificatorias y 2080/2026 confirma marco, no funcionamiento real del carro. Activar red temprana y mantener reanimación segura donde se halle mientras se coordina traslado; no traslado que sustituya RCP ni decisión de médico por app. Validar personal, equipo, oxígeno, DEA, IV/IO y transporte. |
| PCI20 | Confusión posible con rutas especiales o con estado clínico aprobado. | No extrapolar adulto a pediatría/gestación/trauma ni combinar esquemas. Verificar también medicamentos de causas especiales y posparo por separado; no declarar cierre clínico por mapa documental. |

## Disposición de revisión
- Parámetros/dosis son transcripción conceptual de referencias clínicas, no preparación local ni indicación ejecutable. La aritmética de unidades no valida esterilidad, compatibilidad, estabilidad, vía, dilución o velocidad.
- No hay paraclínico obligatorio previo al soporte. Según etiología y recursos se consideran ECG, glucosa, electrolitos, gases y ultrasonido, interpretados por médico, no por captura automática; no demorar RCP. Tras ROSC, seguimiento y cuidados especializados; no alta desde la atención inicial.
- IPS: confirmar composición del equipo, protocolos AHA/ERC elegidos (sin mezclar), capacitación, mantenimiento DEA/manual, farmacia, transporte, destino, criterios locales de finalización. Revisión científica y farmacológica aún pendientes además de IPS: trazabilidad de antiarrítmicos, causas especiales, preparación/etiquetas y esquemas posparo completos.
- Pruebas del lote: identidad única, mapa documental, destinos y barreras, escenarios sintéticos abstractos; no dispositivo real, no pacientes, no certificación clínica. Ninguna modificación al motor ni aprobación clínica. Pendiente de validación clínica por Emiro. Sin publicar.
