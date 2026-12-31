# Hipercalemia aguda en adultos — candidato integrado v2

**31/12/2026, pendiente de validación clínica por Emiro. Borrador privado de revisión, no ejecutable para prescripción.** Reemplaza el mapa documental v1 para revisión, conserva el original para auditoría. No cambia el motor ni la aplicación publicada. Identidad exacta: Urgencias / Endocrino y metabólico / Hipercalemia. Alteraciones de electrolitos es acceso relacionado, no duplicado; hipocalemia, CAD/EHH, intoxicación y paro/posparo tienen rutas separadas.

## Cómo leer el flujo

Una decisión visible cada vez. El bloque de preparación de medicamentos se abre desde el nodo de decisión y vuelve al mismo punto; no salta a otra decisión. Prioridad inmediata: ABCDE, pulso, monitor y remisión desde el inicio cuando hay gravedad o faltan recursos. Las transiciones son opciones clínicas a revisar, no reglas automáticas de triage ni órdenes de administración. La protección miocárdica, redistribución y eliminación se preparan en paralelo según condición, no esperar a terminar el formulario o cada tarjeta. La remisión no interrumpe la estabilización. Sin acceso a producto exacto y protocolo validado, mostrar la limitación clínica y continuar soporte y coordinación.

## Decisiones y flujograma
| Nodo | Decisión / conducta candidata | Siguientes opciones |
|---|---|---|
| K01 | **Entrada y alcance**. Adulto no gestante con sospecha/resultado elevado. Confirmar identidad de muestra, unidad (K mmol/L o mEq/L), hora, medicamentos y antecedentes. Si es menor de edad, gestante, CAD/EHH o intoxicación específica, usar valoración/ruta propia; no transferir dosis. [UKKA, V1] | adulto con sospecha → K02; población o cuadro fuera de alcance → K30 |
| K02 | **Evaluación inmediata y pulso**. Valorar vía aérea, ventilación, circulación, conciencia y exposición; pedir ayuda si inestable. Si no hay pulso, iniciar RCP y no esperar laboratorio. [UKKA, AHA, PCI] | sin pulso → K03; con pulso → K04 |
| K03 | **Paro y causa reversible**. RCP avanzada y desfibrilación cuando indicada. Paro con sospecha fundada de K: RCUK contempla cloruro de calcio 10% 10 mL y bicarbonato 50 mmol IV separados o lavado compatible; AHA eficacia incierta. No medicación rutinaria, no nebulizar salbutamol durante RCP. Activar equipo experto; no abrir pauta de paciente con pulso. [RCUK, AHA, AHA9, CC, BS, PCI] | retorno de circulación: ruta posparo y reevaluación → K30; continúa reanimación especializada → K30 |
| K04 | **Con pulso: gravedad clínica**. Signos vitales, acceso seguro, monitor, buscar debilidad, parálisis, palpitaciones, síncope, bradicardia, disnea, shock. ECG de 12 derivaciones urgente si K ≥6,0 o sospecha grave; continuarlo si ≥6,5, ECG tóxico o moderada con deterioro/ascenso rápido. ECG normal no descarta riesgo. [UKKA, UKKAweb, V1] | inestable o toxicidad ECG sospechada → K05; estable → K06 |
| K05 | **Activar apoyo y remisión desde ahora**. Iniciar estabilización viable y solicitar ayuda/remisión urgente. Obtener ECG y K confiable en paralelo, no diferir valoración de toxicidad hasta laboratorio. Si pierde pulso pasar a reanimación; no demorar por completar formularios. [UKKA, HUN, AHA, V1] | pierde pulso → K03; mantiene pulso → K06 |
| K06 | **Capacidad y limitaciones de la IPS**. Identificar ECG, monitor, acceso IV, bomba, laboratorio/ionograma y gasometría, glucómetro y tiras, rescate de hipoglucemia, nebulizador, personal, disponibilidad de fármacos y transporte/diálisis. Ausencia de recurso activa ayuda/remisión en paralelo; no es motivo para improvisar dosis. [UKKA, HUN, V1] | recursos suficientes para evaluar → K07; recurso esencial ausente o capacidad limitada → K24 |
| K07 | **Confirmar K y causa**. Repetir muestra si hemólisis/duda; muestra venosa cuidada, plasma/suero pareados si pseudohipercalemia probable. Creatinina, urea, glucosa, gasometría/HCO3, Mg/Ca, diuresis; hemograma en sospecha de trombocitosis/leucocitosis, CK si lesión muscular. Gasometría rápida si disponible mientras llega laboratorio. [UKKA, HUN, V1] | K no confiable → K08; K confiable → K09 |
| K08 | **Resultado dudoso**. En estable y sin datos de toxicidad, repetir y revisar artefacto. Si ECG tóxico/deterioro o sospecha severa, no esperar el resultado para atención urgente. Si no se puede comprobar K, no seleccionar dosis por una cifra inválida. [UKKA, V1] | repetición o nueva muestra disponible → K07; toxicidad o deterioro → K10; sin capacidad de confirmar → K24 |
| K09 | **Clasificar potasio confirmado**. Leve 5,5–5,9; moderada 6,0–6,4; grave ≥6,5 mmol/L. Si K <5,5 y no persiste sospecha, buscar otra causa. Toxicidad ECG o inestabilidad prima sobre categoría. No redondear 6,49 a 6,5 automáticamente. [UKKA, UKKAweb] | toxicidad ECG, deterioro o grave → K10; moderada con pulso estable → K11; leve estable → K12; no elevada, sin sospecha persistente → K30 |
| K10 | **Grave, inestable o ECG tóxico**. Monitor ECG continuo, apoyo urgente, valorar hemodiálisis y medidas de estabilización/redistribución/eliminación simultáneas. Si ECG tóxico, revisar calcio; si ECG no tóxico, no administrar calcio por cifra aislada. [UKKA, UKKAweb, V1] | ECG tóxico con pulso → K13; sin toxicidad ECG o pendiente por falta de equipo → K15; pierde pulso → K03 |
| K11 | **Moderada estable**. ECG urgente, valorar ascenso, síntomas, causa, función renal, diuresis y capacidad de seguimiento. Considerar insulina/glucosa (2C) y salbutamol complemento (2C) por criterio médico; monitor continuo si deterioro/ascenso rápido. [UKKA, UKKAweb] | toxicidad ECG o deterioro → K10; redistribución decidida por clínico → K15; sin redistribución indicada: vigilancia y causa → K18 |
| K12 | **Leve estable**. Revisar lesión renal aguda, potasio exógeno, medicamentos y causa; evaluar consulta/hospital si enfermo agudo. No activar insulina, calcio o quelante por el número aislado. Plan de control clínico según causa. [UKKA, HUN, V1] | enfermo agudo, ascenso rápido o recursos insuficientes → K24; estable y recursos adecuados → K27; deteriora → K10 |
| K13 | **Calcio: protección miocárdica**. Cardioprotección transitoria, no reduce K. Referencia UKKA 6,8 mmol Ca: gluconato 10% 30 mL/10 min fuera de peri-paro; cloruro 10% 10 mL/5 min en peri-paro. Confirmar producto y calcio elemental, acceso y velocidad por ficha; no equiparar porcentajes. Revisar ECG (~5 min según ap.7), seguridad e interacciones. [UKKA, MHRA, CA, CC] | producto/vía verificados y decisión médica → K14; producto/vía no verificados o extravasación → K24 |
| K14 | **Reevaluar ECG sin retrasar descenso de K**. Si toxicidad persiste, reevaluar producto, dosis, vía, otros diagnósticos; considerar dosis adicional con criterio y monitor, nunca orden repetida fija. Mantener redistribución/eliminación en paralelo. [UKKA, CA, CC] | con pulso y continúa tratamiento → K15; persiste toxicidad o acceso inseguro → K24; pierde pulso → K03 |
| K15 | **Decisión de redistribución**. Insulina regular soluble IV con glucosa 10 U + 25 g, 15–30 min (UKKA), indicada grave y a considerar moderada. Verificar glucemia basal, K, producto IV exacto, preparación y capacidad de controles/rescate; no NPH, cartucho ni bolo directo. Si glucemia baja, corregir según rama de hipoglucemia antes de automatizar. [UKKA, INS, DEX, SH] | glucemia baja o hipoglucemia clínica → K16; criterios de seguridad confirmados y decisión médica → K17; no verificable o no indicado → K18; sin recursos para estabilizar → K24 |
| K16 | **Rescate de hipoglucemia**. Proteger vía aérea, nada oral si deglución insegura; rescate conforme a HG independiente, confirmar glucosa y reevaluar. JBDS adulto D10 200 mL/15 min o D20 100 mL/15 min son referencias nominales; D20 no localizado y D10/50 requieren validar base y acceso. No dar insulina sobre hipoglucemia no resuelta. [HG, DEX, UKKA] | corregida y clínico reevaluó → K15; persiste, sin acceso/recursos o deterioro → K24 |
| K17 | **Prevenir hipoglucemia por insulina**. Si glucosa inicial <7 mmol/L (~126 mg/dL), UKKA refiere D10 50 mL/h ×5 h. Registrar hora de administración; glucosa a 0,30,60,90,120,180,240,300,360 min y más si alto riesgo/repetición. No omitir si glucosa basal normal. No duplicar glucosa del ensayo INSAKA. [UKKA, INS, DEX, SH] | registra tratamiento y monitorización → K18; hipoglucemia durante vigilancia → K16; no es posible vigilar → K24 |
| K18 | **Coadyuvante: salbutamol**. 10–20 mg nebulizados como complemento (no monoterapia grave). INSAKA 10 mg/30 min beneficio bioquímico adicional modesto. Verificar producto/monitor, riesgo cardiaco, betabloqueantes, hipopotasemia y lactato; no extrapolar dosis respiratoria o repetir automáticamente. [UKKA, SH, INSAKA] | valorar eliminación y causa cualquiera sea respuesta → K19; deterioro o toxicidad → K24 |
| K19 | **Evaluar acidosis y bicarbonato**. No bicarbonato IV rutinario. Acidemia metabólica grave con indicación diferenciada: revisar pH, PaCO2, función renal, ventilación, sodio, volumen; valoración experta. No usar para acidosis respiratoria primaria, ni mezclar con calcio ni retrasar diálisis. [UKKA, BS, BICARICU2, SODaBIC] | considerado o descartado por clínico → K20; acidemia grave/no capacidad → K24 |
| K20 | **Eliminar potasio: diuresis y volumen**. Suspender aportes exógenos. Considerar diurético de asa solo si diuresis y perfusión/volumen adecuados y bajo pauta validada; no usar si anuria como sustituto de diálisis, ni copiar esquema de insuficiencia cardiaca. [UKKA, HUN, IC, V1] | evaluar quelantes y diálisis → K21; anuria, sobrecarga o complicación grave → K22 |
| K21 | **Quelantes: no rescate inmediato**. SZC adyuvante sugerido por UKKA en grave/moderada; referencia 10 g oral tres veces/día hasta 72 h, evaluar a 48 h. Advertencia local contra rescate vital, no sustituye redistribución/diálisis. Patiromer: umbral/gradación UKKA discordantes PDF/web, PLATINUM sin superioridad; no producto local confirmado. Resina cálcica no rutinaria. [UKKA, UKKAweb, Q, PLATINUM] | con o sin quelante, valorar diálisis urgente → K22; sin vía oral segura, omitir quelante/no improvisar → K22 |
| K22 | **Nefrología y diálisis**. En hemodiálisis con K ≥6,5, diálisis urgente; ECG tóxico requiere protección aun si diálisis inmediata. Persistencia, rebote grave, anuria/oliguria, acidosis, sobrecarga refractaria, complicación urémica: consulta urgente; no esperar 24 h ni ensayo de quelante. [UKKA, HUN, Q, BS] | indicación/traslado urgente o no capacidad → K24; vigilancia monitorizada bajo equipo tratante → K23 |
| K23 | **Reevaluación seriada**. K a 1,2,4,6,24 h (moderada/grave), ECG según evolución, glucosa según intervención, vitales/diuresis. Reevaluar antes si deterioro. No usar mejora transitoria para alta; si K sobrecorregido, rama hipocalemia separada. [UKKA, UKKAweb, SH, DEX] | pierde pulso → K03; ECG tóxico o rebote/persistencia grave → K10; hipoglucemia → K16; estable sin criterios de alarma → K26; sin recursos o falla manejo → K24 |
| K24 | **Ayuda y remisión: barrera de recursos**. Solicitar soporte y remisión urgente según gravedad. Continuar medidas seguras disponibles, monitor, obtener/confirmar muestras, no administrar fármaco no verificado ni improvisar concentración/vía. No esperar recurso farmacológico para activar traslado. [UKKA, HUN, V1] | traslado en preparación o demora → K25; recurso resuelto y estabilizado, revalorar → K04; pierde pulso → K03 |
| K25 | **Traslado y vigilancia durante demora**. Registrar hora, ECG/K/glucemia, tratamientos y dosis exactos, vías, toxicidad, respuesta y próximos controles. Comunicar receptor, garantizar personal/monitorización y capacidad de rescate según condición. No dejar sin observación tras caída inicial. [UKKA, HUN, V1] | traslado/entrega al receptor → K29; deterioro con pulso → K10; pierde pulso → K03; espera con monitorización → K23 |
| K26 | **Disposición de moderada/grave**. Grave requiere ingreso monitorizado aun si K descendió; moderada según evolución, causa, función renal y capacidad. No alta si K persiste, rebote, controles pendientes, hipoglucemia, lesión renal aguda o recursos insuficientes. [UKKA, HUN, V1] | grave o riesgo/monitorización pendiente → K29; moderada con estabilidad sostenida revisada por clínico → K27; nuevo deterioro → K10 |
| K27 | **Prevención y decisión clínica de egreso**. Revisar fármacos causales (RAASi, antagonistas mineralocorticoides, AINE, trimetoprim, heparina, suplementos/sustitutos de sal); corregir causa y reevaluar reintroducción de tratamiento cardiorrenal. Verificar K seriado, seguimiento, retorno y capacidad; nunca alta por criterio automatizado. [UKKA, HUN, V1] | criterios y plan documentados por clínico, no grave → K28; sin criterios o riesgo → K29; deterioro → K10 |
| K28 | **Egreso documentado por clínico**. Comunicar síntomas de retorno (debilidad, palpitaciones, síncope, disnea), control K/función renal con fecha individualizada, revisión de medicación y seguimiento. No alta automática. [UKKA, HUN, V1] | Fin documental, no cierre clínico. |
| K29 | **Ingreso monitorizado o entrega al receptor**. Traslado o ingreso con registro completo y continuidad de monitorización. No representa resolución, cierre clínico ni autorización médica. [UKKA, HUN, V1] | Fin documental, no cierre clínico. |
| K30 | **Salir a evaluación/ruta correspondiente**. Mantener soporte y valoración médica según situación; no reutilizar las dosis de hipercalemia en paro, posparo, hipocalemia, pediatría, gestación o CAD/EHH. [V1, AHA, PCI] | Fin documental, no cierre clínico. |

## Tarjetas de tratamiento para revisión

Las dosis son referencias verificadas por indicación, no prescripción autorizada. No hay botón que calcule volumen, repita dosis, ni inicie tratamiento. Los datos regulatorios completos permanecen en la auditoría separada; aquí se conserva el bloqueo de seguridad que cambia la conducta.

### T1 · Gluconato / cloruro de calcio
- **Objetivo e indicación:** Protección miocárdica. ECG tóxico; seleccionar según pulso/peri-paro.
- **Dosis, vía y tiempo:** 6,8 mmol Ca elemento; referencia UKKA: gluconato 10% 30 mL o cloruro 10% 10 mL. IV segura; cloruro en peri-paro según producto y acceso. 10 min gluconato /5 min cloruro; ECG ~5 min y reevaluar, no repetición fija.
- **Preparación y presentación:** No verificada local: gluconato 4 exp distintos; cloruro 0 mono CUM, dihidrato 6,8 mmol vs hexahidrato 4,565 mmol en 10 mL de 10%; no equivalencia por volumen/porcentaje.
- **Alternativa/ante falla:** Si producto/vía no verificables, apoyo/remisión en paralelo, no sustituir volumen de otra sal; no retrasar redistribución.
- **Vigilancia y seguridad:** ECG, vía, extravasación, calcio; no mezclar bicarbonato/fosfato/ceftriaxona ni ignorar riesgo digoxina.
- Fuentes: CA, CC, UKKA, MHRA.

### T2 · Insulina humana regular soluble + glucosa
- **Objetivo e indicación:** Redistribución. Grave; considerar moderada, previa glucemia y recursos.
- **Dosis, vía y tiempo:** 10 U + glucosa 25 g, UKKA; no aplicar pauta CAD/EHH o INSAKA 50 g. Infusión IV, no bolo directo; no NPH ni cartucho IV. 15–30 min, sin repetición automática.
- **Preparación y presentación:** 25 g nominales D10 250 mL / D20 125 mL / D50 50 mL: contraste aritmético únicamente; D20 no localizado, D10/50 base hidratada/anhidra y acceso distintos. INSULEX R CUM SC; concepto IV no inserto final. WOSULIN R vial y cartucho no equivalentes. Concentración final/estabilidad, material, cebado y doble verificación sin validar.
- **Alternativa/ante falla:** Apoyo/remisión urgente si falta producto/vigilancia; no cambiar insulina ni vía por analogía.
- **Vigilancia y seguridad:** Glucosa basal y seriada, K, ECG, hipoglucemia/hipopotasemia, renal y balance.
- Fuentes: INS, DEX, UKKA, INSAKA.

### T3 · Dextrosa al 10% posterior
- **Objetivo e indicación:** Prevención de hipoglucemia. Glucosa basal <7 mmol/L (~126 mg/dL), después de insulina/glucosa.
- **Dosis, vía y tiempo:** 50 mL/h ×5 h, 250 mL/25 g nominales. IV por acceso validado. 5 h; glucosa 0,30,60,90,120,180,240,300,360 min, extender si alto riesgo.
- **Preparación y presentación:** D10 verificar base química/volumen/hidratada o anhidra, bomba y tolerancia hídrica; no duplicar INSAKA 50 g.
- **Alternativa/ante falla:** Rescate de hipoglucemia en HG; nada oral si deglución insegura, glucagón IM según ficha si falta acceso; no improvisar D50.
- **Vigilancia y seguridad:** Glucemia, acceso, volumen; si baja corregir y reevaluar; no omitir control si basal ≥126.
- Fuentes: UKKA, DEX, HG, INS.

### T4 · Salbutamol
- **Objetivo e indicación:** Redistribución complementaria. Complemento grave; considerar moderada, no mono.
- **Dosis, vía y tiempo:** 10–20 mg nebulizados; INSAKA 10 mg. Inhalación por nebulizador. INSAKA 30 min para 10 mg; no tiempo fijo para 20 mg o repetición.
- **Preparación y presentación:** Ventilan 5 mg base/mL; 2/4 mL concentrado aritméticos no volumen final; no 20 mg con preparación respiratoria; no usar jarabe, aerosol, fenoterol o mezcla.
- **Alternativa/ante falla:** No sustituye insulina, calcio indicado, eliminación o diálisis; no nebulizar durante RCP.
- **Vigilancia y seguridad:** ECG/FC/PA, K, glucosa, lactato según cuadro; respuesta 20–40% baja, no escalar taquipnea por reflejo.
- Fuentes: UKKA, SH, INSAKA.

### T5 · Bicarbonato de sodio IV
- **Objetivo e indicación:** Acidemia seleccionada (no rutina HK). Valorar acidemia metabólica significativa y condiciones específicas, no rutinario.
- **Dosis, vía y tiempo:** No dosis universal con pulso; referencia BICARICU-2 4,2% 125–250 mL/30 min solo UCI seleccionada. IV controlada; no mezcla con calcio. BICARICU-2 gasometría 1–4 h y meta pH≥7,30 en estudio, no copiar a CAD ni primer nivel.
- **Preparación y presentación:** 8,4%=1 mmol/mL frente a 4,2%=0,5; no CUM IV 4,2% localizado; no preparar por equivalencia de volumen.
- **Alternativa/ante falla:** Corregir causa/ventilación, valoración experta y diálisis si indicada; paro causa específica en T9.
- **Vigilancia y seguridad:** Na, K, calcio ionizado, pH/PaCO2, perfusión, balance, ECG y extravasación; no corregir pH aislado.
- Fuentes: UKKA, BS, BICARICU2, SODaBIC.

### T6 · Diurético de asa
- **Objetivo e indicación:** Eliminar potasio si diuresis y perfusión. Selección individual por diuresis, perfusión, volumen y función renal.
- **Dosis, vía y tiempo:** No pauta universal para HK, no duplicar manejo de falla cardiaca. Según medicamento/indicación validada. Reevaluar balance, diuresis y función renal.
- **Preparación y presentación:** Consultar ficha específica de furosemida/IC sin trasladar automáticamente la dosis de congestión.
- **Alternativa/ante falla:** Si anuria/oliguria significativa, sobrecarga refractaria o indicación renal, consulta/diálisis urgente.
- **Vigilancia y seguridad:** PA, diuresis, balance, K, creatinina, hipovolemia.
- Fuentes: UKKA, HUN, IC.

### T7 · Ciclosilicato de zirconio sódico (SZC)
- **Objetivo e indicación:** Eliminación complementaria no inmediata. UKKA grave y considerar moderada, no rescate vital.
- **Dosis, vía y tiempo:** Referencia 10 g oral tres veces/día, corrección hasta 72 h; local reevaluación a 48h y extensión hasta 24h si persiste. Oral, deglución segura. Revisar a 48 h; no usar como pauta crónica o de HD.
- **Preparación y presentación:** Sachets 5/10 g suspensión ~45 mL de agua según concepto; inserto final/stock sin verificar.
- **Alternativa/ante falla:** No sustituye medidas urgentes/diálisis, si no hay deglución omitir; no intercambiar resina.
- **Vigilancia y seguridad:** K, edema, carga sodio, interacciones con medicamentos, hipopotasemia.
- Fuentes: UKKA, Q, INVIMAquel.

### T8 · Patiromer/resina cálcica
- **Objetivo e indicación:** Otra eliminación complementaria. Patiromer discordancia UKKA agudo PDF ≥6,0 (1C) vs web ≥6,5 (2B); no CUM localizado. Resina no rutinaria en aguda.
- **Dosis, vía y tiempo:** UKKA ap.7 patiromer 8,4 g oral diario referencia, no pauta activada; no resina de rescate. Oral solo si deglución segura; no vía rectal para producto local no confirmado. Patiromer comienzo tardío 4–7 h; no rescate ni pauta universal de repetición.
- **Preparación y presentación:** No producto local patiromer; Kelassens 15 g sachet/frasco no equivalentes, 99 vs 99,75 g/100g en fuentes; no trasladar etiqueta de otra jurisdicción.
- **Alternativa/ante falla:** Medidas urgentes en paralelo; no retrasar diálisis por quelante.
- **Vigilancia y seguridad:** K, Mg, Ca, función GI, riesgo de necrosis con resinas e interacciones; separar según producto.
- Fuentes: UKKA, UKKAweb, Q, PLATINUM.

### T9 · Calcio cloruro + bicarbonato
- **Objetivo e indicación:** Paro por causa reversible específica. Solo sospecha fundada de paro hipercalémico; AHA eficacia incierta.
- **Dosis, vía y tiempo:** RCUK: cloruro 10% 10 mL y bicarbonato 50 mmol IV. IV en vías separadas o lavado compatible entre fármacos; vía según equipo y producto. No repetición automática; no interrumpir RCP ni desfibrilación.
- **Preparación y presentación:** No equivalencias entre sales, producto exacto no validado; no mezcla ni bolo rutinario.
- **Alternativa/ante falla:** RCP avanzada y causas reversibles; equipo experto; no salbutamol nebulizado durante RCP.
- **Vigilancia y seguridad:** Ritmo y respuesta durante reanimación, gasometría/electrolitos si disponibles y posparo.
- Fuentes: RCUK, AHA, AHA9, CC, BS, BIHCA, PCI.

## Consistencia científica: hallazgos nuevos y pendientes

- UKKA julio 2026: la página de hospital 16.6.2 dice patiromer ≥6,5 mmol/L (2B), mientras PDF pp.15 y108 dice ≥6,0 (1C) y tabla de cambios p.6 dice >6,0. La etiqueta PDF también dice 16.2 en el bloque de resina, pero razonamiento 16.6.3 no recomienda rutina (2B). Mantener ambos umbrales y gradaciones, no escoger uno por inferencia. Patiromer sin CUM localizado y PLATINUM (febrero 2026) sin superioridad demostrada (111 analizados); no es equivalencia ni prueba de ineficacia absoluta. ENERGIZE a 4 h inconcluso (diferencia −0,13 mmol/L IC95% −0,44 a 0,17); uso de SZC no resuelve urgencia.
- INSAKA (14/12/2026) 398 analizados: combinación reduce K 0,22 mEq/L más que insulina/dextrosa a 60 min, sin beneficio clínico demostrado. Protocolo estudiado 50 g glucosa/10 U y el registro mezcla denominaciones aspártica y regular; no cambia la referencia UKKA 25 g ni habilita sustitución. No extrapolar a SCA, CAD/EHH, gestación ni necesidad de diálisis o ventilación urgente excluidas.
- Cloruro de calcio: 1 g/10 mL de dihidrato ~6,8 mmol; hexahidrato en ficha AEMPS 9,13 mEq/10 mL = 4,565 mmol. Gluconato local cuatro expedientes con distintas composiciones, no calcular por “10%”. No se confirmó presentación mono de cloruro IV en búsqueda nacional. Calcio no disminuye K.
- Bicarbonato: BICARICU-2 no demostró menor mortalidad; SODa-BIC junio 2026 no demostró mejor desenlace renal compuesto; BIHCA junio 2026 no demuestra beneficio rutinario en paro. ILCOR actualización noviembre 2026 etiquetada 2027 permanece borrador; no citar como final. 8,4% y 4,2% no son iguales por volumen. No usar bicarbonato para corregir hipoventilación primaria.
- Dextrosa: no encontrado D20/D25 IV en consulta específica. 50 g hidratada/100 mL equivale aproximadamente 45,5 g anhidra; no aplicar fórmula sin especie/concentración verificada, no infundir bolsa completa por hábito. En hipoglucemia, la referencia de rescate es otra indicación y no debe confundirse con la prevención.
- HUN 2024 (secciones T/U y p.52) habla de discusión en 24 h para ciertos cuadros de lesión renal aguda; no usar como tiempo de espera cuando la hipercalemia es grave/refractaria. K ≥6,5 en hemodiálisis requiere diálisis urgente aun con descenso temprano por redistribución.

## Matriz de decisiones pendientes
| Hallazgo | Riesgo/decisión de revisión | Restricción que conserva seguridad |
|---|---|---|
| HK-01 | Umbrales, ECG y prioridad clínica; normal no excluye gravedad. | No clasificar por ECG normal o cifra redondeada |
| HK-02 | Pseudo, muestra y etiología; prueba dudosa sin retrasar urgencia. | No convertir resultado dudoso en normal ni asignar dosis |
| HK-03 | UKKA 16.2a 2C/16.2b 1C: calcio indicado por toxicidad, no reduce K; referencia 6,8 mmol. | No calcio por cifra aislada |
| HK-04 | Cloruro 10% dihidrato vs hexahidrato, gluconato composiciones distintas y riesgos de acceso. | No equivalencia por porcentaje o volumen |
| HK-05 | 10 U regular soluble IV + 25 g por 15–30 min; INSULEX y WOSULIN con vía/forma no confirmadas. | No bolo directo, NPH ni cartucho IV |
| HK-06 | D10 posterior solo basal <7 mmol/L; horarios y extensión por riesgo. | No omitir controles ni duplicar dextrosa |
| HK-07 | Salbutamol complemento; INSAKA 2026, 398 analizados, diferencia ajustada +0,22 vs insulina/glucosa. | No monoterapia grave ni repetir por respuesta supuesta |
| HK-08 | Quelantes tardíos; 11 CUM activos, advertencia local y PLATINUM sin superioridad. Umbral patiromer PDF/web discordante. | No quelante como rescate ni posponer diálisis |
| HK-09 | K seriado y control de rebote/hipoglucemia. | No salida por mejoría transitoria |
| HK-10 | Diálisis urgente en hemodiálisis grave y escalamiento por refractaria; plazo HUN 24h no espera urgente. | No retrasar diálisis ni remisión |
| HK-11 | Bicarbonato no rutina; paro selectivo y evidencia BIHCA/BICARICU/SODa-BIC. | No administrar bicarbonato o calcio rutinarios en paro |
| HK-12 | Prevención, causa, tratamiento cardiorrenal, alta decidida por clínico. | No suspender definitivamente ni alta automática |
| HK-13 | Dextrosa nominal 10/50 con diferencia hidratada/anhidra; D20 no localizado. | No convertir gramos/volumen o acceso automáticamente |
| HK-14 | Si hipoglucemia, rescate separado, reevaluar antes de insulina. | No administrar insulina sobre hipoglucemia no resuelta |
| HK-15 | Sin capacidad, soporte y remisión desde inicio, comunicación durante traslado. | No convertir ausencia de recurso en una dosis improvisada |
| HK-16 | Discordancia UKKA16.6.2 PDF ≥6,0 1C y web ≥6,5 2B, tabla p6 >6.0; no elegir automáticamente. | No activar umbral único de patiromer |
| HK-17 | No duplicar insulina o glucosa de INSAKA; identidad insulina del registro contradictoria, desenlace bioquímico. | No sustituir regular por aspártica ni cambiar carga por ensayo |
| HK-18 | No copiar presentación 4,2% de ensayo para 8,4% local; bicarbonato IV 3 exp, 19 CUM; norma literal 1 µg/mL. | No convertir volumen ni corregir unidad ambigua automáticamente |
| HK-19 | Poblaciones/indicaciones distintas y vínculo con paro; no importar AHA de paro a pulso. | No aplicar a pediatría, gestación, CAD/EHH o intoxicación específica |
| HK-20 | Revisión de registros completada documentalmente, no inserto final ni stock IPS; 94 rutas conservadas. | No habilitar receta ni declarar aprobación clínica |

## Auditoría y referencias
- **V1** [hipercalemia-candidato-integrado-v1.md](hipercalemia-candidato-integrado-v1.md), blob c388734901f8da971b47b1608a1a17aa46351a08; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **CA** [gluconato-calcio-revision-parcial.md](gluconato-calcio-revision-parcial.md), blob b261970d09e565835efd5e60ceeece037c9f48f2; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **CC** [cloruro-calcio-revision-20261231.md](cloruro-calcio-revision-20261231.md), blob 6338460c9e4fbfe78614c1ee4edcdddfb789662b; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **INS** [crisis-insulina-regular-20261227.md](crisis-insulina-regular-20261227.md), blob 28d0985917de5f11c71b0392057b2b6c3cf96982; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **DEX** [dextrosa-rescate-revision-parcial.md](dextrosa-rescate-revision-parcial.md), blob ca7542b9006d0b15d48bc517e1a21eded2ae61eb; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **SH** [salbutamol-hipercalemia-20261231.md](salbutamol-hipercalemia-20261231.md), blob 76b472af18aaf3c948593647d8aa4da63941ea85; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **Q** [quelantes-potasio-revision-20261231.md](quelantes-potasio-revision-20261231.md), blob a5fac48579714b678625a5f8e4b6c8fb2ea2f740; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **BS** [bicarbonato-sodio-iv-20261231.md](bicarbonato-sodio-iv-20261231.md), blob 6636a94c95140bea0e83ffb15039d14682b03bf1; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **HG** [hipoglucemia-candidato-integrado-v1.md](hipoglucemia-candidato-integrado-v1.md), blob 945bf04e6677046d21b86b36ed17a8e11d7f37b9; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **IC** [insuficiencia-cardiaca-aguda-candidato-integrado-v2.md](insuficiencia-cardiaca-aguda-candidato-integrado-v2.md), blob 8be170abfdae92faa0dc8d833bc2e7906d5f1f39; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **PCI** [paro-adulto-candidato-integrado-v1.md](paro-adulto-candidato-integrado-v1.md), blob 025fd3e74ea51cb368c18dcdaf9eb334bb83b638; consulta documentada en el archivo correspondiente, 26–31/12/2026.
- **UKKA** [UKKA](https://guidelines.ukkidney.org/wp-content/uploads/2026/06/FINAL-VERSION-UKKA-CLINICAL-PRACTICE-GUIDELINE-MANAGEMENT-OF-HYPERKALAEMIA-IN-ADULTS-UPDATED-JULY-2026.pdf); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **UKKAweb** [UKKAweb](https://guidelines.ukkidney.org/hyperkalaemia/6-summary-of-clinical-practice-guideline-for-hyperkalaemia/6-2-section-ii-hospital/); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **HUN** [HUN](https://www.hun.edu.co/sites/default/files/2024-09/02_19_Daruma_vfinal_0.pdf#page=48); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **RCUK** [RCUK](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **AHA** [AHA](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **AHA9** [AHA9](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support/); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **INSAKA** [INSAKA](https://doi.org/10.1001/jamainternmed.2026.6614); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **PLATINUM** [PLATINUM](https://doi.org/10.1136/bmjopen-2025-105103); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **BIHCA** [BIHCA](https://doi.org/10.1001/jama.2026.10628); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **BICARICU2** [BICARICU2](https://doi.org/10.1001/jama.2025.20231); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **SODaBIC** [SODaBIC](https://doi.org/10.1056/NEJMoa2600526); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **MHRA** [MHRA](https://www.gov.uk/drug-device-alerts/national-patient-safety-alert-potential-risk-of-underdosing-with-calcium-gluconate-in-severe-hyperkalaemia-natpsa-slash-2023-slash-007-slash-mhra); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **ILCORdraft** [ILCORdraft](https://costr.ilcor.org/document/pharmacological-interventions-for-the-acute-treatment-of-hyperkalemia-als-3403-tf-sr); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **INVIMAins** [INVIMAins](https://www.invima.gov.co/biblioteca/download/123332#page=72); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **INVIMAquel** [INVIMAquel](https://www.invima.gov.co/biblioteca/download/90774); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **INVIMAsal** [INVIMAsal](https://www.invima.gov.co/biblioteca/download/146249#page=24); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.
- **INVIMAbic** [INVIMAbic](https://invima.gov.co/biblioteca/download/123134#page=70); consultada/revisada 31/12/2026, o en reconciliación de origen indicada.

## Estado y límites de cierre

- Evaluación inicial, categorías, monitorización y remisión: referencias reconciliadas documentalmente, pendientes de revisión clínica de esta versión. Fármacos/indicaciones/dosis/alternativas: contrastes especificados, no validados para ejecución. La preparación, especie química, concentración, vía, compatibilidad, estabilidad y disponibilidad del producto exacto no se certifican automáticamente. Sin acceso a formularios/etiqueta colombiana final por medicamento, no marcar el algoritmo terminado. IPS debe confirmar recursos, stock y transporte; no es la única condición restante.
- No se agregan expedientes/CUM nuevos: el lote integra evidencia y matrices anteriores. 30 nodos documentales (sustitución del mapa v1 de 20; no contar como ruta adicional), 9 tarjetas, 20 hallazgos, 20 barreras. Prueba sintética del grafo, referencias, unidades, ramas y no automatización; no prueba clínica ni equipo real HP/iPad. Pendiente de validación clínica por Emiro; no publicación.
