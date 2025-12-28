EJECUCION PASO A PASO

Requisitos
1) k6 v1.4.2 instalado (ruta tipica: C:\Program Files\k6\k6.exe).
2) Acceso a Internet para consumir el endpoint de login.

Archivos clave
- Script: login_test.js
- Datos: data/users.csv
- Reporte: reports/summary.json (se genera al ejecutar)
- Ejemplo: reports/summary.sample.json (placeholder de estructura)

Ejecucion
1) Validar que los datos CSV existan en `data/users.csv`.
2) Ejecutar la prueba con 20 TPS:
   k6 run --summary-export=reports/summary.json login_test.js
   (si no esta en PATH: "C:\Program Files\k6\k6.exe" run --summary-export=reports/summary.json login_test.js)

Opcional
- Cambiar URL base:
  $env:BASE_URL='https://fakestoreapi.com'; k6 run --summary-export=reports/summary.json login_test.js
- Cambiar archivo CSV:
  $env:DATA_FILE='data/users.csv'; k6 run --summary-export=reports/summary.json login_test.js

Validaciones configuradas
- p(95) < 1500 ms para la duracion de solicitudes.
- tasa de error < 3% de peticiones fallidas.

Notas
- El escenario usa un generador de llegadas constante para sostener 20 TPS durante 1 minuto.
- El reporte JSON queda en `reports/summary.json`.
