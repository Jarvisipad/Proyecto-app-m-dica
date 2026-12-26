# Control de calidad del desarrollo clinico

Fecha de inicio: 2026-12-17. Rama: desarrollo-clinico.

## Estado inicial verificado
- index.html contiene el aviso: "Simulacion educativa. No validado para atencion de pacientes".
- El acceso solicita correo y contrasena; la interfaz advierte que el contenido educativo en GitHub es publico.
- La aplicacion publicada en main no debe modificarse mediante este trabajo.
- No se ha demostrado aun validacion clinica ni pruebas funcionales completas.

## Criterios obligatorios para cada ruta
- Evaluacion inicial y signos de inestabilidad.
- Diagnosticos diferenciales y pruebas indicadas, con criterios de uso.
- Decision estable/inestable y acciones inmediatas.
- Tratamientos especificos con dosis, via, intervalo, duracion y ajuste pertinente.
- Contraindicaciones, interacciones, monitorizacion y criterios de escalamiento.
- Criterios de remision, ingreso, observacion y alta.
- Fuente primaria identificable, fecha de consulta y aplicabilidad a Colombia.
- Revision clinica independiente antes de habilitar contenido para uso asistencial.

## Pruebas minimas por lote
1. Verificar que el catalogo y la navegacion no se rompan.
2. Comprobar calculadoras con casos de referencia y limites.
3. Probar flujos de autenticacion y ausencia de datos sensibles en registros.
4. Probar Safari iOS, Chrome Android y modo sin conexion.
5. Registrar pruebas ejecutadas, resultados y pendientes en el commit.

## Proxima tarea tecnica
Auditar el contenido terapeutico de las rutas actuales; priorizar las rutas de mayor riesgo. No completar dosis por inferencia ni presentar contenido pendiente como aprobado.

## Lote técnico 2026-12-25: referencias de fichas sin conexión
- Se corrigió la pérdida de URL de las referencias cuando se consulta una ficha educativa local. Se conserva la referencia textual y el enlace original visible y copiable; solo se habilitan enlaces HTTP(S) sin credenciales. La apertura es manual y no inicia una navegación cuando el dispositivo está sin conexión.
- No se modificaron indicaciones clínicas, fuentes, fechas de revisión, permisos de usuario ni criterios de aprobación. Los enlaces no constituyen una verificación de vigencia o disponibilidad.
- Se incrementó el identificador del paquete de caché a 63-offline-referencias para que la instalación futura mantenga la separación entre versiones.
- Prueba ejecutada: node tests/offline-references.cjs. El código anterior falla (ningún enlace visible); el cambio pasa con DOM simulado, incluyendo enlaces inválidos, navegación manual tras reconectar y cierre del lector. También se verificó la sintaxis de los scripts.
- Se ampliaron las pruebas de navegador tests/offline-education.cjs con la referencia de bronquitis y una ficha sintética. La ejecución integral queda pendiente: el entorno de prueba no tiene un ejecutable Chromium funcional. Tampoco se ha probado en el iPad ni se ha publicado el cambio.

## Lote técnico 2026-12-25: filtro bibliográfico de consensos
- Se añadió a la biblioteca científica un tipo independiente «Consenso» (consensus statement[pt]) y se muestra el tipo de publicación en las búsquedas guardadas, para diferenciar consultas con idéntico término y año.
- Verificación de NCBI: ESearch en PubMed el 25/12/2026, con el filtro PMID 39052901 y el intervalo 2024/01/01–2026/12/25. El tipo consenso recuperó ese PMID (1 registro); el filtro guía recuperó 0. Es una comprobación de indexación, no una búsqueda exhaustiva ni una aprobación clínica. Fuente: https://pubmed.ncbi.nlm.nih.gov/39052901/ y https://pubmed.ncbi.nlm.nih.gov/help/#publication-type-pt.
- Se advierte que la indexación puede omitir documentos todavía no clasificados; el filtro no sustituye la revisión metodológica o clínica. No se modificaron pautas, dosis, fuentes de las fichas ni aprobaciones.
- Prueba ejecutada: node tests/evidence-consensus.cjs (en el código anterior no existe la opción y falla; en el cambio pasa). Comprueba en DOM simulado opción, separación Guía/Consenso, consulta, persistencia, cambio de año en Bogotá, rechazo de años futuros y eliminación. Sintaxis del script HTML y SW comprobada.
- Se amplió la prueba de navegador existente para comprobar guardado y restauración de ambos tipos; no ejecutada por falta del binario Chromium. Paquete de caché 64-evidencia-consenso; no se publicó ni probó físicamente en iPad.

## Lote técnico 2026-12-25: matriz para revisión clínica
- Se mantuvo el inventario CSV original y se añadió un botón independiente dentro del control editorial. Exporta una fila por entrada (área, grupo, tema y código de borrador), presencia de campos básicos, procedencia compartida y referencias visibles de la ficha específica, sin declarar vigencia ni exhaustividad. Si no existe ficha específica, señala que se deben revisar estructuras u otros borradores vinculados.
- Incluye columnas manuales vacías para registrar revisor, fecha, población, diagnóstico/paraclínicos, manejo, seguridad, evidencia y dictamen. Todas las entradas se mantienen «No aprobado»; el archivo no altera la aplicación ni guarda una aprobación. Sin datos de pacientes. Formato UTF-8 con BOM; escape de comillas, separadores y valores con prefijo que pudiera ser interpretado como fórmula.
- Prueba ejecutada: node tests/review-matrix.cjs. La versión anterior falla por falta del control; la nueva pasa. Reconstrucción del catálogo mediante declaraciones y operaciones del código: 94 entradas, 94 tuplas distintas (área/grupo/tema), Dengue en tres áreas diferenciadas. Pruebas de exportación sobre fichas base y sintéticas, campos ausentes, referencias HTTP(S), duplicados y estado no aprobado; no es un cotejo clínico de las 94 rutas.
- Se añadió al test de navegador la descarga real y cotejo de 94 filas, pero no se ejecutó debido a falta de Chromium funcional; verificación en iPad pendiente. Paquete 65-matriz-revision, sin publicación. La matriz no modifica tratamientos ni algoritmos y el sangrado digestivo alto conserva prioridad para revisión clínica.

## Lote 2026-12-25: sangrado digestivo alto, trazabilidad y datos faltantes
- Se verificó la referencia de Blatchford 2000 en PubMed: PMID 11073021, DOI terminado en 02816-6. El enlace anterior identificaba otro artículo. Se corrigió únicamente la referencia, sin cambiar la fórmula.
- Reproducción técnica: FormData de BUN ausente devolvía null y el manejador lo convertía a 0. Se rechazan campos numéricos ausentes, vacíos o con espacios; no se alteró el algoritmo de puntuación, sus límites ni la decisión clínica.
- Test node tests/sda-gbs-input.cjs: el código anterior falló por BUN ausente; corregido pasa en formulario simulado. Prueba valores límite del código vigente, ausencia de otros datos, bloqueo tras alarma y enlace. Sintaxis comprobada. Pendientes navegador, iPad y revisión clínica de umbrales y unidades.
- Se añadió docs/revision-clinica/sangrado-digestivo-alto.md, expediente de contraste de nueve puntos con fuentes primarias, erratas, casos y decisiones pendientes. No es una guía aprobada; no cambia pautas ni dosis, no usa datos reales ni habilita atención. Paquete 66-sda-entrada-segura; sin publicación.

## Lote 2026-12-25: navegación por siglas y negaciones
- Se reprodujo que buscar «A.C.V.» fragmentaba la sigla en letras y sugería numerosas rutas no relacionadas, mientras «ACV» encontraba la entrada de déficit neurológico agudo. El buscador común a la vista principal y educativa ahora une solo siglas con puntos presentes en su diccionario vigente (ACV, IVU, FA, etc.), rechaza siglas desconocidas/malformadas en vez de ampliar la búsqueda y conserva el filtro por área.
- No se eliminan palabras de negación: una entrada con «no», «sin», «niega» o «negativo/a» solo devuelve títulos literales que contienen la frase completa, por ejemplo «Cistitis aguda no complicada». No se interpretan relatos ni presencia/ausencia clínica de síntomas. Se añadió aviso breve en ambos lectores.
- Prueba node tests/catalog-search.cjs: reconstrucción de las 94 entradas; falla la versión previa con A.C.V.; pasa la corrección con siglas normales y punteadas, desconocidas, filtros, negación, títulos literales, síntomas y búsqueda vacía. Se volvieron a ejecutar con éxito review-matrix, evidence-consensus, sda-gbs-input y offline-references; sintaxis HTML/SW comprobada. Suite de navegador ampliada para verificar paridad online/offline, no ejecutada en este entorno; prueba física iPad pendiente.
- Paquete 67-busqueda-siglas. No se cambió ninguna ficha, pauta, fuente clínica ni estado de aprobación; no se publicó.

## Lote 2026-12-25: auditoría parcial de sepsis y choque
- Se ejecutó la skill de revisión clínica con alcance explícito de una ruta prioritaria. Expediente docs/revision-clinica/sepsis-y-choque-septico.md con 12 hallazgos identificados, evidencia SSC 2026, documentación INVIMA de noradrenalina y disponibilidad nacional (listado noviembre 2026), límites de fuente institucional colombiana y farmacología pendiente. Se mantiene la app intacta durante el auditaje.
- Riesgo crítico SEPSIS-01 reproducido: la búsqueda de adrenalina coincide con noradrenalina por subcadena. Criterio de coincidencia de palabras completas en prueba separada; aún no incorporado. Próximo lote técnico prioritario.
- Test node tests/sepsis-audit.cjs: seis ramas sintéticas, reproducción explícita del defecto, prueba del criterio propuesto y comprobación dimensional del ejemplo regulatorio. Sin prueba clínica, navegador, iPad ni aprobación.
- Dos expedientes parciales en la ronda (SDA y sepsis, cuatro títulos de catálogo vinculados); cero completos. Pendiente fuente nacional aplicable a baja complejidad, antibióticos por foco, otras dosis/diluciones y recursos reales. No se cambió index.html, SW, pautas, aprobación ni producción.

## Lote 2026-12-25: corregir SEPSIS-01 en el índice farmacológico
- Corregida en desarrollo la coincidencia por subcadena Adrenalina/Noradrenalina. Usa secuencias de palabras completas con alias existentes (acentos, mayúsculas, separación por signos), preservando extractos y referencias de los borradores; el título explicita que son menciones y no prescripciones. No evalúa indicación, dosis o concentración.
- Prueba node tests/pharm-index.cjs: en la versión previa aparece Sepsis bajo Adrenalina de forma errónea; después no, y sí aparece bajo Noradrenalina. Comprueba alias, texto de exclusión, fuente y navegación en DOM simulado. node tests/sepsis-audit.cjs: regresión de casos, nombres y aritmética pasa. Suite de navegador ampliada; no ejecutada por falta de Chromium funcional. Cache 68-indice-medicamentos.
- Expediente de sepsis conserva su historia y añade cierre técnico de SEPSIS-01. Sin cambios a fichas, dosis, fuentes clínicas, aprobaciones, ni publicación. Seguimiento: revisar normativa colombiana vigente y alcance real de habilitación, dotación y servicio farmacéutico de baja complejidad, distinguir requisitos mínimos de listas de financiación/registro/abastecimiento; elaborar vademécum solo con datos verificados y mantener validación pendiente.

## Lote 2026-12-25: base normativa del vademécum colombiano
- Se incorporaron el expediente docs/revision-clinica/vademecum-marco-normativo.md y su matriz JSON: diez criterios con fuentes y localizadores. Confirmadas revocatoria 1732/2026 por 2080 y modificación transitoria 2313/2026 con plazos 2027 (no exención de condiciones).
- Separados habilitación, registro sanitario/inserto, financiación, seguimiento de abastecimiento y stock institucional. Contrato documental de producto y de esquema por cada tupla área/grupo/tema, con estados independientes y sin trasladar faltantes de literatura a IPS.
- Validación estructural en memoria de IDs, fuentes y campos; sin cambios en app, caché, algoritmos, dosis o aprobaciones. Cero productos o rutas adicionales revisados en este lote. Próximo paso: conciliar el inventario y verificar productos e insertos por registro y presentación, priorizando alto riesgo, antes de completar esquemas de las 94 entradas. No se publicó.

## Lote 2026-12-26: conciliación del vademécum y registros de norepinefrina
- Reconstruidas 94 tuplas, 85 títulos y 29 medicamentos preliminares. Matriz docs/revision-clinica/vademecum-inventario-rutas.json mapea menciones literales de las tres estructuras del índice: 25 entradas con menciones de los 29, 69 sin; 13 con ejemplos de candidatos adicionales. No confundir cobertura de inventario con verificación clínica.
- Consulta en datos abiertos oficiales INVIMA con actualización de filas 16/12/2026: tres expedientes vigentes, 18 filas, 14 CUM únicos, 12 activos y dos inactivos. Anotada discordancia cantidad/descripcion de ADS-NOLTRON, no resuelta por inferencia. Listado abastecimiento noviembre, entrada 260, no desabastecido con cierre 30/09, coexistente con lista MVND entrada 258 del 12/11. No prueba stock actual. Expediente docs/revision-clinica/vademecum-productos-noradrenalina.json y explicación vademecum-conciliacion-inicial.md.
- Pruebas estructurales en memoria: identidad de rutas, nombres y CUM, coincidencia exacta sin confundir adrenalina/noradrenalina, duplicados concordantes y aritmética de concentración. Se identificó documento de registro PRIDAM cuyo PDF devolvió 404; acta de unificación no es inserto final. Cero insertos finales nuevos y cero esquemas nuevos validados; continuar verificación documental, no derivar faltantes a IPS. Sin cambios a app/SW/dosis/aprobación y sin publicación.

## Lote 2026-12-26: adrenalina, seguridad de vías y presentaciones
- Expedientes docs/revision-clinica/vademecum-productos-adrenalina.json y adrenalina-revision-parcial.md. Consulta oficial CUM ATC C01CA24, corte 16/12: 143 filas, cinco registros, 30 CUM únicos (23 activos, 7 inactivos). Se verificaron campos coincidentes y preservaron vías múltiples; Ryan solo IV/SC en CUM frente a concepto 2021 con IM, pendiente inserto/acto final. ECAR ficha pública confirma producto, no inserto final. Oferta histórica no equivale a stock.
- Contraste de fragmentos paro y bradicardia con AHA 2025, ILCOR 2026 ALS 3212 (publicación final), WAO 2020/RCUK 2025/Gina 2026. Documentadas discrepancias de vía, concentración, intervalo e indicación; anafilaxia no es título propio en 94 entradas y está excluida de crisis asmática. Siete hallazgos; propuesta de revisión, no cambio asistencial.
- Pruebas estructurales y cotejo de datos originales, agrupación por expediente/CUM y conjuntos de vías; dos menciones exactas, 94 tuplas conservadas, sin insertar otro título. Cero insertos finales nuevos ni rutas completas. Sin cambios a app, SW, tratamientos, aprobación ni publicación. Próximo lote: otros productos críticos (insulina, sulfato de magnesio u oxitocina) y documentación individual de insertos.

## Lote 2026-12-26: sulfato de magnesio y kit de emergencias obstétricas
- Verificado el anexo 7 de Resolución 3280/2018 p.340 (compilada con modificaciones, 1575/2026 altera 4.2 IVE, no anexo 7): 19 renglones y cantidades de stock normativo de kit de baja complejidad específico, no canasta universal. Matriz docs/revision-clinica/vademecum-kit-obstetrico-3280.json. Incluye 20 ampollas de 2 g de magnesio y dos de gluconato cálcico 10%/10 mL.
- Datos abiertos INVIMA: tres registros, ocho CUM únicos, seis activos; consulta textual recuperó Ryan con ATC A06AD04 omitido al filtrar B05XA05, cantidades comerciales discordantes; listado abastecimiento usa B05XA01 (cloruro potásico según índice ATC), monitorización 20%. Ficha específica Ropsohn V00 recuperada, no inserto final ni dosis/preparación completa. No interpretar inventario nacional como stock IPS.
- Expedientes docs/revision-clinica/vademecum-productos-sulfato-magnesio.json y sulfato-magnesio-revision-parcial.md: siete hallazgos, contraste 3280, GPC 2013, OMS 2025/NICE, discrepancia de volumen/flujo/gotas comprobada aritméticamente. No corregir tratamiento por inferencia; una ruta revisada parcialmente, cero completas, cero insertos finales nuevos. Revisión estructural de 19 renglones, 14 filas/8 códigos y aritmética sin orden de tratamiento; no cambios aplicación/SW, ni publicación.
