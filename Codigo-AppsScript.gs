// Pega este código en Google Sheets: Extensiones → Apps Script.
// Luego: Implementar → Nueva implementación → Aplicación web
//   Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier persona
// Copia la URL que termina en /exec y pégala en index.html (const SHEET_URL).

const HOJA = 'Asistencia';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(HOJA);
    if (!sh) {
      sh = ss.insertSheet(HOJA);
      sh.appendRow(['Fecha y hora', 'Nombre completo', 'Tipo', 'Empresa (proveedor)', 'Celular', '¿Asiste?', 'N.º personas', 'Comentario']);
    }
    const p = e.parameter;
    const limpiar = v => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, 300);
    sh.appendRow([new Date(), limpiar(p.nombre), limpiar(p.tipo), limpiar(p.empresa), limpiar(p.celular), limpiar(p.asiste), Number(p.personas) || 0, limpiar(p.comentario)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('La lista de asistencia está activa ✅');
}
