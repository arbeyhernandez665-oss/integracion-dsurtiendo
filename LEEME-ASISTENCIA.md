# Cómo conectar la invitación con la lista de asistencia (Excel en Google Sheets)

1. Entra a https://drive.google.com → **Nuevo → Subir archivo** → sube `Asistencia-Integracion-Dsurtiendo.xlsx`.
2. Ábrelo y ve a **Archivo → Guardar como Hojas de cálculo de Google**.
3. En la hoja nueva: **Extensiones → Apps Script**.
4. Borra lo que aparece, pega todo el contenido de `Codigo-AppsScript.gs` y guarda (💾).
5. **Implementar → Nueva implementación** → ⚙️ tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Clic en **Implementar** → **Autorizar acceso** → elige tu cuenta → *Configuración avanzada* → *Ir a… (no seguro)* → **Permitir**.
6. Copia la **URL de la aplicación web** (termina en `/exec`) y envíasela a Claude, o pégala en `index.html` en `const SHEET_URL = "";`.

Cada confirmación aparecerá como una fila nueva en la pestaña **Asistencia**, y la pestaña **Resumen** cuenta cuántos van.
Para descargarla como Excel: **Archivo → Descargar → Microsoft Excel (.xlsx)**.
