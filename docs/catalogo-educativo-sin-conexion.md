# Catálogo educativo sin conexión

Esta rama no modifica datos, dosis, calculadoras, reglas de Firebase, roles ni la publicación de producción.

## Uso
1. Con conexión, inicie sesión con un perfil médico, revisor o administrador ya aprobado y espere a que se prepare la copia local (Instalación y conexión).
2. En la sección de la cuenta, seleccione **Habilitar catálogo sin conexión por 24 horas**.
3. Al perder internet, incluso después de cerrar y abrir la aplicación, seleccione **Abrir catálogo educativo sin conexión**. La búsqueda usa el mismo índice público de nombres, síntomas y abreviaturas que el catálogo en línea. Por ejemplo, «ACV», «IVU», «dolor en el pecho», «falta de aire» y «vómito con sangre». Las frases muestran temas de estudio, sin inferir diagnóstico ni edad; las siglas del índice (como «FA») se buscan como palabras completas. Cada resultado indica el área (por ejemplo, «Dengue · Urgencias» o «Dengue · Salud territorial») y, por separado, «Ficha educativa disponible» o «Sin ficha local». El área identifica la entrada del catálogo: no implica que el borrador compartido contenga recomendaciones específicas para esa área. Solo los primeros se pueden abrir. El contador indica cuántos resultados tienen ficha en esta copia, no cuántos protocolos están aprobados. La vista no incluye acceso a la cuenta, administración, calculadoras, fuentes externas ni autorización clínica. No ingrese datos de pacientes.
4. Una señal de Wi-Fi no cierra la ficha abierta. La cuenta se vuelve a verificar sin recargar; la vista local se cierra cuando el perfil queda confirmado, cuando se confirma la pérdida de acceso o cuando se sale de la ficha manualmente. Si el sitio no logró cargar los servicios de inicio de sesión, la opción de recargar está en la pantalla de acceso y no interrumpe la lectura. La preferencia local se borra al cerrar sesión o al confirmar que el perfil ya no tiene acceso al catálogo. No puede detectar una revocación mientras no tenga internet: solo conserva material público de simulación, no datos ni permisos de Firebase. El plazo limita la exposición accidental local; no es un control de acceso a información privada.

El service worker instala el HTML y los recursos requeridos como una única versión. Una descarga incompleta no reemplaza la versión activa. Si hay actualización lista, cierre todas las ventanas de la aplicación y vuelva a abrirla. El service worker no intercepta Firebase, fuentes externas ni rutas ajenas a la aplicación.

## Prueba física pendiente en el iPad
- Use únicamente el **icono de inicio de la compilación de desarrollo**. Abra ese icono con conexión, inicie sesión con un perfil de prueba autorizado y habilite allí la copia por 24 horas. Habilitarla en una pestaña de Safari no prepara la copia del icono independiente: [WebKit documenta la separación del almacenamiento](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/#login-cookies).
- Desconecte el iPad de internet, cierre por completo la app y vuelva a abrir el mismo icono. Abra el catálogo: busque «ACV» y abra su ficha educativa; busque «dolor precordial» y confirme que las dos entradas indican «Sin ficha local» sin ofrecer un botón. Compruebe que una red sin acceso real deja abierta la ficha; reconecte a una red funcional y confirme que la vista no se cierra hasta verificar el perfil.
- Esta prueba no requiere datos ni casos de pacientes y no valida contenido clínico.

## Pruebas
- Chromium automatizado, con Firebase simulado y sin credenciales reales: migración desde la versión anterior, descarga incompleta y recuperación, actualización sin mezclar versiones, recarga en modo sin conexión, paridad de búsqueda para siglas y síntomas, lectura educativa y aviso de ficha no disponible, reconexión, restricción de estudiantes y cuentas suspendidas o pendientes, cierre de sesión y caducidad.
- El código que contiene algoritmos y calculadoras quedó idéntico a la base.
- Pendiente: Safari/iPad y Chrome/Android físicos e inicio de sesión en un entorno de prueba autorizado. No se publicó a producción.

Ejecute `node tests/offline-education.cjs` con Playwright y Chromium instalados. Para reproducir la migración, exporte el commit anterior a un directorio y pase su ruta con `APP_MEDICA_OLD`. `CHROME_HEADLESS_SHELL` es opcional para usar un binario local.
