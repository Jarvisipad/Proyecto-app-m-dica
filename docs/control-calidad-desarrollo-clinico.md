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
