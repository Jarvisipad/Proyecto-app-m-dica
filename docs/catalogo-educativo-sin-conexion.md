# Catálogo educativo sin conexión

Esta rama no modifica datos, dosis, calculadoras, reglas de Firebase, roles ni la publicación de producción.

## Uso
1. Con conexión, inicie sesión con un perfil médico, revisor o administrador ya aprobado y espere a que se prepare la copia local (Instalación y conexión).
2. En la sección de la cuenta, seleccione **Habilitar catálogo sin conexión por 24 horas**.
3. Al perder internet, incluso después de cerrar y abrir la aplicación, seleccione **Abrir catálogo educativo sin conexión**. La búsqueda consulta las entradas públicas de la aplicación. Solo muestra una ficha local cuando ya existe un borrador específico. La vista no incluye acceso a la cuenta, administración, calculadoras, fuentes externas ni autorización clínica. No ingrese datos de pacientes.
4. Al volver a conectarse, se cierra la vista local y se verifica nuevamente la cuenta. La preferencia local se borra al cerrar sesión o al confirmar que el perfil ya no tiene acceso al catálogo. No puede detectar una revocación mientras no tenga internet: solo conserva material público de simulación, no datos ni permisos de Firebase. El plazo limita la exposición accidental local; no es un control de acceso a información privada.

El service worker instala el HTML y los recursos requeridos como una única versión. Una descarga incompleta no reemplaza la versión activa. Si hay actualización lista, cierre todas las ventanas de la aplicación y vuelva a abrirla. El service worker no intercepta Firebase, fuentes externas ni rutas ajenas a la aplicación.

## Pruebas
- Chromium automatizado, con Firebase simulado y sin credenciales reales: migración desde la versión anterior, descarga incompleta y recuperación, actualización sin mezclar versiones, recarga en modo sin conexión, búsqueda y lectura educativa, reconexión, restricción de estudiantes y cuentas suspendidas o pendientes, cierre de sesión y caducidad.
- El código que contiene algoritmos y calculadoras quedó idéntico a la base.
- Pendiente: Safari/iPad y Chrome/Android físicos e inicio de sesión en un entorno de prueba autorizado. No se publicó a producción.

Ejecute `node tests/offline-education.cjs` con Playwright y Chromium instalados. Para reproducir la migración, exporte el commit anterior a un directorio y pase su ruta con `APP_MEDICA_OLD`. `CHROME_HEADLESS_SHELL` es opcional para usar un binario local.
