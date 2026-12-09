/**
 * OPCIONAL — Guarda cada pedido de la web en la hoja "Pedidos web".
 * 1. En la planilla: Extensiones > Apps Script, pegá este código.
 * 2. Implementar > Nueva implementación > Aplicación web.
 *    Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario.
 * 3. Copiá la URL que termina en /exec y pegala en config.js (urlRegistroPedidos).
 */
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Pedidos web') || ss.insertSheet('Pedidos web');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Fecha', 'Pedido', 'Nombre', 'Teléfono', 'Zona', 'Entrega', 'Dirección', 'Provincia', 'CP', 'DNI', 'Pago', 'Productos', 'Total', 'Comentarios', 'Estado']);
  }
  var f = d.form || {};
  var productos = (d.cart || []).map(function (l) { return l.qty + ' x ' + l.id + (l.color ? ' (' + l.color + ')' : ''); }).join('\n');
  var dir = f.zona === 'sanjuan'
    ? (f.entregaSJ === 'envio' ? f.calle + ', ' + f.depto : 'Retiro')
    : [f.calle, f.numero, f.piso, f.localidad].filter(String).join(' ');
  sh.appendRow([new Date(), d.id, f.nombre, f.tel, f.zona === 'sanjuan' ? 'San Juan' : 'Otra provincia',
    f.zona === 'sanjuan' ? f.entregaSJ : f.envioTipo, dir, f.provincia || 'San Juan', f.cp || '', f.dni || '',
    f.pago, productos, Math.round(d.totales.total), f.nota || '', 'Nuevo']);
  return ContentService.createTextOutput('ok');
}
