# Control técnico HIC01 — simulador educativo de déficit neurológico agudo

Fecha: 27 de diciembre de 2026, Colombia. Padre: 18a4d17de2b07483a05cf9208dd2e39294624202.

## Problema reproducido

El simulador `stroke24` aceptaba la marca booleana `bleed: true` antes de comprobar si había neuroimagen confirmada. Dos entradas sintéticas contradictorias (imagen ausente y explícitamente falsa) devolvían la rama hemorrágica aun sin ese requisito.

## Corrección acotada

Se conserva la prioridad de inestabilidad y todas las cadenas de salida existentes. Se comprueba `imaging === true` antes de considerar `bleed === true`. No se cambian dosis, umbrales, criterios de reperfusión, tratamiento ni fichas clínicas. Los tipos de entrada siguen siendo estrictos; no se convierte una cadena o número en un booleano válido. Se incrementa la versión de caché y se ajusta la prueba de renovación del service worker.

## Pruebas

* Control negativo: la prueba nueva falla al ejecutarse sobre el HTML anterior, en el caso de hemorragia declarada sin imagen.
* Control positivo: siete casos explícitos (cinco existentes en la interfaz y dos contradictorios) y 4.096 combinaciones de valores booleanos, ausentes y otros tipos. Prueba ejecuta directamente la función del HTML; no replica la implementación para obtener su salida.
* Diez suites Node anteriores pasan; el inventario final conserva 94 rutas (55 parciales, 7 vinculadas y 32 sin contenido específico) y cero aprobaciones. Comprobación sintáctica de scripts HTML, service worker y prueba Playwright.
* No se ejecutó la prueba integral en navegador ni prueba en iPad: Chromium local no dispone del binario subyacente. Las pruebas son de código y simulación, no de uso asistencial.

## Alcance y pendientes

HIC01 queda corregido únicamente en la simulación (véase hemorragia-intracerebral-candidato-20261227.md). La ruta asistencial y el candidato hemorrágico continúan pendientes de revisión clínica y farmacológica. La ausencia de neuroimagen no establece un diagnóstico, y la simulación no autoriza prescripciones ni altas. No se modifica main, no se publica ni se declara aprobada ninguna ruta.
