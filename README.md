# Ecos Shop · web propia con pedidos por WhatsApp

Tienda estática (HTML + CSS + JS, sin servidor ni base de datos) pensada para GitHub Pages: costo $0.

El cliente arma el carrito, completa sus datos, elige dónde está (San Juan u otra provincia) y cómo pagar, y el pedido completo llega a tu WhatsApp con el mensaje armado.

## Archivos que vas a tocar

| Archivo | Para qué |
|---|---|
| `config.js` | Número de WhatsApp, descuentos, cuotas, textos de San Juan |
| `productos.js` | Productos, precios, fotos, colores, stock |
| `img/` | Fotos (JPG de ~900 px para que cargue rápido) |

## Reglas que ya trae

- Precio por transferencia (20% OFF) grande en rosado; precio con tarjeta y 3 cuotas sin interés abajo.
- Descuento por cantidad en todo el carrito: 2 unidades 15%, 3 o más 20%.
- Efectivo solo si el cliente elige **San Juan** (retiro en el local o Uber Moto con envío a cotizar).
- Otra provincia: pide DNI, provincia, localidad, código postal, calle, número, piso/depto y si es a domicilio o sucursal del Correo.
- Productos con `precio: null` se muestran como "Consultá el precio" y entran al pedido como "a confirmar".
- El carrito y los datos del cliente quedan guardados en su navegador.
- Link directo a un producto: `https://<usuario>.github.io/<repo>/#producto/flip-6`

## Publicar en GitHub Pages

1. En el repositorio: **Settings > Pages**.
2. Source: **Deploy from a branch**, Branch: **main**, carpeta **/ (root)**. Guardar.
3. En 1 o 2 minutos queda en `https://<usuario>.github.io/<repo>/`.

Cada cambio que se sube a `main` se publica solo.

## Conexión con la app de gestión

Poné la URL /exec de la app en `urlApp` de `config.js`. La web pide `?api=web` (stock y precios por SKU) y manda cada pedido por POST con `accion: "pedidoWeb"`.
