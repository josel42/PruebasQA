EJECUCION DETALLADA

1. Requisitos previos
- Sistema operativo: Windows 10 o superior.
- PowerShell 5.1 o superior.
- Acceso a Internet para consumir el endpoint de login.
- k6 version 1.4.2 disponible en PATH, o usar el binario local del proyecto:
  - k6\k6-v1.4.2-windows-amd64\k6.exe

2. Verificacion de archivos
- Script principal: `login_test.js`.
- Datos de prueba: `data/users.csv` (con encabezado `username,password`).
- Carpeta de reportes: `reports` (debe existir para exportar el JSON).
  - Si no existe: `New-Item -ItemType Directory -Force reports`

3. Verificar la instalacion de k6
- Si esta en PATH:
  k6 version
- Si usas el binario local del proyecto:
  .\k6\k6-v1.4.2-windows-amd64\k6.exe version

4. Ejecucion basica (20 TPS durante 1 minuto)
- Con k6 en PATH:
  k6 run --summary-export=reports/summary.json login_test.js
- Con binario local:
  .\k6\k6-v1.4.2-windows-amd64\k6.exe run --summary-export=reports/summary.json login_test.js

5. Parametros opcionales
- Cambiar URL base:
  $env:BASE_URL='https://fakestoreapi.com'; k6 run --summary-export=reports/summary.json login_test.js
- Cambiar archivo CSV:
  $env:DATA_FILE='data/users.csv'; k6 run --summary-export=reports/summary.json login_test.js

6. Resultado esperado
- Reporte de salida: `reports/summary.json`.
- Umbrales configurados:
  - p(95) < 1500 ms
  - tasa de error < 3%
- El escenario usa un generador de llegadas constante para sostener 20 TPS durante 1 minuto.
