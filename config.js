// =====================================================================
//  CONFIGURACIÓN DE LA TIENDA — lo único que hace falta tocar a mano
// =====================================================================
window.CONFIG = {
  // Número de WhatsApp que recibe los pedidos. Formato internacional SIN +,
  // espacios ni guiones. Argentina celular: 549 + característica + número.
  // Ejemplo San Juan: "5492645123456"
  whatsapp: "",

  instagram: "ecosshop.ar",

  // Descuento pagando por transferencia o en efectivo (0.20 = 20%)
  descuentoTransferencia: 0.20,
  descuentoEfectivo: 0.20,

  // Cuotas sin interés con tarjeta de crédito
  cuotasSinInteres: 6,

  // Descuento por cantidad en toda la tienda (unidades totales del carrito)
  descuentoCantidad: [
    { desde: 3, descuento: 0.20 },
    { desde: 2, descuento: 0.15 },
  ],

  // Textos de entrega en San Juan
  sanJuan: {
    retiro: "Retiro sin cargo (coordinamos punto y horario por WhatsApp)",
    envio: "Envío a domicilio en San Juan",
  },

  // Opcional: URL de la Web App de Apps Script para guardar cada pedido en
  // la planilla (ver apps-script/Pedidos.gs). Vacío = no se guarda.
  urlRegistroPedidos: "",
};
