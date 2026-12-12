// =====================================================================
//  CONFIGURACIÓN DE LA TIENDA — lo único que hace falta tocar a mano
// =====================================================================
window.CONFIG = {
  // Número de WhatsApp que recibe los pedidos. Formato internacional SIN +,
  // espacios ni guiones. Argentina celular: 549 + característica + número.
  // Ejemplo San Juan: "5492645123456"
  whatsapp: "5492645054346",

  instagram: "ecosshop.ar",

  // Orden de las categorías en el menú "Productos" y en la página.
  // Una categoría sin productos no se muestra. Las nuevas van al final.
  categorias: ["Auriculares", "Parlantes JBL", "Kits", "Cargadores", "Cables", "Fundas", "Protectores y vidrios"],

  // Descuento pagando por transferencia o en efectivo (0.20 = 20%)
  descuentoTransferencia: 0.20,
  descuentoEfectivo: 0.20,

  // Cuotas sin interés con tarjeta de crédito
  cuotasSinInteres: 3,

  // Descuento por cantidad en toda la tienda (unidades totales del carrito)
  descuentoCantidad: [
    { desde: 3, descuento: 0.20 },
    { desde: 2, descuento: 0.15 },
  ],

  // Textos de entrega en San Juan
  sanJuan: {
    retiro: "Retiro sin cargo en nuestro local (te pasamos la dirección y el horario por WhatsApp)",
    direccionRetiro: "Benavidez, J5400 Chimbas, San Juan",
    mapaRetiro: "https://maps.app.goo.gl/NcgfFmBZex7qC5Kj6",
    envio: "Envío por Uber Moto",
    envioDetalle: "Te cotizamos el envío por WhatsApp según tu dirección",
  },

  // Datos para transferir (se muestran al cliente después de enviar el pedido)
  transferencia: {
    titular: "Cristian Dario Lopez Gil",
    cvu: "0000003100018935777296",
    alias: "ecos.shop",
    banco: "Mercado Pago",
  },

  // URL de la app de gestión (Apps Script, termina en /exec).
  // Con esto la web lee stock y precios de la app y le manda cada pedido.
  // Vacío = la web usa solo lo que dice productos.js.
  urlApp: "https://script.google.com/macros/s/AKfycbxSXabGNPjgBSo-Y3d8DRFBw6zcqm-SmWSgq-8xmkcsA8fKUGQ0zsF2EDjwK__83Rn4Nw/exec",
};
