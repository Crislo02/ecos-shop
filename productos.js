// =====================================================================
//  CATÁLOGO DE ECOS — editá este archivo para cambiar productos y precios
// =====================================================================
//  precio:  precio de lista (con tarjeta). null = "Consultar precio".
//  antes:   precio tachado (opcional, null para no mostrar).
//  visible: false = el producto no aparece en la web.
//  stock:   false = aparece como "Sin stock" y no se puede agregar.
//  imagenes: rutas dentro de la carpeta img/. La primera es la de portada.
//  colores: (opcional) lista de colores, cada uno con sus fotos.
// =====================================================================
window.PRODUCTOS = [
  {
    "id": "ecos-pro-2",
    "nombre": "Ecos Pro 2 (con cancelación de ruido activa)",
    "categoria": "Auriculares",
    "precio": 47900,
    "antes": 58900,
    "destacado": true,
    "imagenes": [],
    "descripcion": "<p><strong>Los auriculares inalámbricos de Ecos.</strong> Estética y funciones tipo Pro, con cancelación de ruido activa.</p><ul><li>Cancelación de ruido activa y modo ambiente.</li><li>Estuche de carga incluido.</li><li>Funcionan con iPhone y Android.</li></ul>",
    "visible": true,
    "stock": true
  },
  {
    "id": "ecos-pro-2-pack",
    "nombre": "Ecos Pro 2 · Pack x2",
    "categoria": "Auriculares",
    "precio": 74900,
    "antes": 95800,
    "destacado": true,
    "imagenes": [],
    "descripcion": "<p><strong>Llevá dos y ahorrá.</strong> Ideal para regalar o para compartir en casa.</p><ul><li>2 Ecos Pro 2 con cancelación de ruido activa.</li><li>Cada uno con su estuche de carga.</li></ul>",
    "visible": true,
    "stock": true
  },
  {
    "id": "flip-6",
    "nombre": "Parlante Flip 6",
    "categoria": "Parlantes",
    "precio": null,
    "antes": null,
    "destacado": true,
    "colores": [
      {
        "nombre": "Rojo",
        "imagenes": [
          "img/flip6-rojo-1.jpg",
          "img/flip6-rojo-2.jpg",
          "img/flip6-rojo-3.jpg",
          "img/flip6-rojo-4.jpg",
          "img/flip6-rojo-5.jpg"
        ]
      },
      {
        "nombre": "Negro",
        "imagenes": [
          "img/flip6-negro-1.jpg",
          "img/flip6-negro-2.jpg",
          "img/flip6-negro-3.jpg",
          "img/flip6-negro-4.jpg",
          "img/flip6-negro-5.jpg"
        ]
      },
      {
        "nombre": "Azul",
        "imagenes": [
          "img/flip6-azul-1.jpg",
          "img/flip6-azul-2.jpg",
          "img/flip6-azul-3.jpg",
          "img/flip6-azul-4.jpg",
          "img/flip6-azul-5.jpg"
        ]
      },
      {
        "nombre": "Verde",
        "imagenes": [
          "img/flip6-verde-1.jpg",
          "img/flip6-verde-2.jpg",
          "img/flip6-verde-3.jpg",
          "img/flip6-verde-4.jpg",
          "img/flip6-verde-5.jpg"
        ]
      },
      {
        "nombre": "Blanco",
        "imagenes": [
          "img/flip6-blanco-1.jpg",
          "img/flip6-blanco-2.jpg",
          "img/flip6-blanco-3.jpg",
          "img/flip6-blanco-4.jpg",
          "img/flip6-blanco-5.jpg"
        ]
      },
      {
        "nombre": "Turquesa",
        "imagenes": [
          "img/flip6-turquesa-1.jpg",
          "img/flip6-turquesa-2.jpg",
          "img/flip6-turquesa-3.jpg",
          "img/flip6-turquesa-4.jpg",
          "img/flip6-turquesa-5.jpg"
        ]
      },
      {
        "nombre": "Rosa",
        "imagenes": [
          "img/flip6-rosa-1.jpg",
          "img/flip6-rosa-2.jpg",
          "img/flip6-rosa-3.jpg",
          "img/flip6-rosa-4.jpg",
          "img/flip6-rosa-5.jpg"
        ]
      },
      {
        "nombre": "Gris",
        "imagenes": [
          "img/flip6-gris-1.jpg",
          "img/flip6-gris-2.jpg",
          "img/flip6-gris-3.jpg",
          "img/flip6-gris-4.jpg",
          "img/flip6-gris-5.jpg"
        ]
      },
      {
        "nombre": "Camuflado",
        "imagenes": [
          "img/flip6-camuflado-1.jpg",
          "img/flip6-camuflado-2.jpg",
          "img/flip6-camuflado-3.jpg",
          "img/flip6-camuflado-4.jpg",
          "img/flip6-camuflado-5.jpg"
        ]
      }
    ],
    "imagenes": [
      "img/flip6-rojo-1.jpg",
      "img/flip6-rojo-2.jpg",
      "img/flip6-rojo-3.jpg",
      "img/flip6-rojo-4.jpg",
      "img/flip6-rojo-5.jpg"
    ],
    "descripcion": "<p><strong>Sonido potente para llevar a todos lados.</strong></p><ul><li>Bluetooth.</li><li>Resistente al agua y al polvo.</li><li>9 colores para elegir.</li></ul>",
    "visible": true,
    "stock": true
  },
  {
    "id": "cargador-20w",
    "nombre": "Cargador 20W USB-C · Carga rápida",
    "categoria": "Cargadores y cables",
    "precio": null,
    "antes": null,
    "imagenes": [
      "img/cargador-20w-1.jpg",
      "img/cargador-20w-2.jpg",
      "img/cargador-20w-3.jpg"
    ],
    "descripcion": "<p><strong>Cargá tu iPhone en mucho menos tiempo.</strong> El cargador de 20W con salida USB-C es el que recomienda Apple para la carga rápida de los iPhone.</p><h3>Lo que tenés que saber</h3><ul><li><strong>Carga rápida</strong> en iPhone 8 o más nuevos (usándolo con un cable USB-C).</li><li><strong>Funciona con:</strong> iPhone, iPad, AirPods y cualquier equipo que cargue por USB-C.</li><li>Se enchufa directo en la pared, en enchufes de 2 patas planas.</li><li>Chico, liviano y fácil de llevar.</li></ul><h3>¿Qué cable necesito?</h3><ul><li><strong>iPhone 15, 16 o 17:</strong> cable USB-C a USB-C.</li><li><strong>iPhone 14 o anteriores:</strong> cable USB-C a Lightning.</li></ul><p>¿Te falta el cable? Llevá el <strong>Kit Cargador 20W + Cable</strong> y te queda todo listo para usar.</p><h3>Incluye</h3><ul><li>1 cargador 20W USB-C (sin cable).</li></ul>",
    "visible": true,
    "stock": true
  },
  {
    "id": "cable-c-c",
    "nombre": "Cable USB-C a USB-C · Carga rápida",
    "categoria": "Cargadores y cables",
    "precio": null,
    "antes": null,
    "imagenes": [
      "img/cable-c-c-1.jpg",
      "img/cable-c-c-2.jpg"
    ],
    "descripcion": "<p><strong>El cable para los equipos nuevos.</strong> USB-C en las dos puntas, para cargar rápido y pasar datos.</p><h3>Lo que tenés que saber</h3><ul><li><strong>Funciona con:</strong> iPhone 15, 16 y 17, iPad con USB-C, MacBook, AirPods con USB-C y celulares Android con USB-C.</li><li><strong>Carga rápida</strong> usándolo con un cargador USB-C de 20W o más.</li><li>También sirve para pasar fotos y archivos a la compu.</li></ul><h3>Incluye</h3><ul><li>1 cable USB-C a USB-C (sin cargador).</li></ul><p>¿Te falta el cargador? Llevá el <strong>Kit Cargador 20W + Cable USB-C a USB-C</strong>.</p>",
    "visible": true,
    "stock": true
  },
  {
    "id": "cable-c-lightning",
    "nombre": "Cable USB-C a Lightning · Carga rápida",
    "categoria": "Cargadores y cables",
    "precio": null,
    "antes": null,
    "imagenes": [
      "img/cable-c-lightning-1.jpg",
      "img/cable-c-lightning-2.jpg",
      "img/cable-c-lightning-3.jpg",
      "img/cable-c-lightning-4.jpg"
    ],
    "descripcion": "<p><strong>El cable de carga rápida para iPhone con conector Lightning.</strong> Una punta USB-C (va al cargador) y la otra Lightning (va al iPhone).</p><h3>Lo que tenés que saber</h3><ul><li><strong>Funciona con:</strong> iPhone 14 o anteriores, AirPods con estuche Lightning e iPad con Lightning.</li><li><strong>Carga rápida</strong> en iPhone 8 o más nuevos, usándolo con un cargador USB-C de 20W.</li><li>También sirve para pasar fotos y archivos a la compu.</li></ul><h3>Incluye</h3><ul><li>1 cable USB-C a Lightning (sin cargador).</li></ul><p>¿Te falta el cargador? Llevá el <strong>Kit Cargador 20W + Cable USB-C a Lightning</strong>.</p>",
    "visible": true,
    "stock": true
  },
  {
    "id": "cable-usb-lightning",
    "nombre": "Cable USB a Lightning",
    "categoria": "Cargadores y cables",
    "precio": null,
    "antes": null,
    "imagenes": [
      "img/cable-usb-lightning-1.jpg",
      "img/cable-usb-lightning-2.jpg",
      "img/cable-usb-lightning-3.jpg",
      "img/cable-usb-lightning-4.jpg"
    ],
    "descripcion": "<p><strong>El cable clásico de iPhone.</strong> Una punta USB común (la rectangular) y la otra Lightning.</p><h3>Lo que tenés que saber</h3><ul><li><strong>Funciona con:</strong> iPhone 14 o anteriores, AirPods con estuche Lightning e iPad con Lightning.</li><li>Va con los cargadores USB comunes, la compu o el auto.</li><li>Ideal como cable de repuesto para la casa, el trabajo o el auto.</li></ul><p><strong>¿Querés carga rápida?</strong> Para eso necesitás el <strong>Cable USB-C a Lightning</strong> con el <strong>Cargador 20W</strong>.</p><h3>Incluye</h3><ul><li>1 cable USB a Lightning (sin cargador).</li></ul>",
    "visible": true,
    "stock": true
  },
  {
    "id": "bateria-magsafe",
    "nombre": "Batería MagSafe inalámbrica",
    "categoria": "Cargadores y cables",
    "precio": null,
    "antes": null,
    "imagenes": [
      "img/bateria-magsafe-1.jpg",
      "img/bateria-magsafe-2.jpg",
      "img/bateria-magsafe-3.jpg",
      "img/bateria-magsafe-4.jpg"
    ],
    "descripcion": "<p><strong>Batería extra que se pega sola atrás de tu iPhone.</strong> Se engancha con imanes y lo carga sin cables, así no te quedás sin batería en la calle.</p><h3>Lo que tenés que saber</h3><ul><li><strong>Funciona con:</strong> iPhone 12 o más nuevos (los que tienen MagSafe).</li><li>Se pega con imanes y carga sin cables: la ponés y listo.</li><li>Seguís usando el celular mientras carga.</li><li>Se recarga por cable.</li></ul><p>Si usás funda, tiene que ser compatible con MagSafe (con imán) para que se pegue bien.</p><h3>Incluye</h3><ul><li>1 batería MagSafe.</li></ul>",
    "visible": true,
    "stock": true
  },
  {
    "id": "kit-20w-lightning",
    "nombre": "Kit Cargador 20W + Cable USB-C a Lightning",
    "categoria": "Cargadores y cables",
    "precio": 73800,
    "antes": null,
    "imagenes": [
      "img/kit-20w-lightning-1.jpg",
      "img/kit-20w-lightning-2.jpg",
      "img/kit-20w-lightning-3.jpg",
      "img/kit-20w-lightning-4.jpg"
    ],
    "descripcion": "<p><strong>Todo lo que necesitás para cargar rápido tu iPhone con Lightning.</strong> Cargador de 20W y cable USB-C a Lightning, listos para usar.</p><h3>Lo que tenés que saber</h3><ul><li><strong>Funciona con:</strong> iPhone 14 o anteriores, AirPods con estuche Lightning e iPad con Lightning.</li><li><strong>Carga rápida</strong> en iPhone 8 o más nuevos.</li><li>Lo enchufás, conectás el iPhone y listo.</li></ul><h3>Incluye</h3><ul><li>1 cargador 20W USB-C.</li><li>1 cable USB-C a Lightning.</li></ul><p><strong>¿Tenés iPhone 15, 16 o 17?</strong> Llevá el <strong>Kit Cargador 20W + Cable USB-C a USB-C</strong>.</p>",
    "visible": true,
    "stock": true
  },
  {
    "id": "kit-20w-c",
    "nombre": "Kit Cargador 20W + Cable USB-C a USB-C",
    "categoria": "Cargadores y cables",
    "precio": 66800,
    "antes": null,
    "imagenes": [
      "img/kit-20w-c-1.jpg",
      "img/kit-20w-c-2.jpg",
      "img/kit-20w-c-3.jpg",
      "img/kit-20w-c-4.jpg"
    ],
    "descripcion": "<p><strong>Todo lo que necesitás para cargar rápido tu iPhone nuevo.</strong> Cargador de 20W y cable USB-C a USB-C, listos para usar.</p><h3>Lo que tenés que saber</h3><ul><li><strong>Funciona con:</strong> iPhone 15, 16 y 17, iPad con USB-C, AirPods con USB-C y celulares Android con USB-C.</li><li><strong>Carga rápida</strong> para tu iPhone.</li><li>Lo enchufás, conectás el celular y listo.</li></ul><h3>Incluye</h3><ul><li>1 cargador 20W USB-C.</li><li>1 cable USB-C a USB-C.</li></ul><p><strong>¿Tenés iPhone 14 o anterior?</strong> Llevá el <strong>Kit Cargador 20W + Cable USB-C a Lightning</strong>.</p>",
    "visible": true,
    "stock": true
  },
  {
    "id": "funda-magsafe",
    "nombre": "Funda transparente MagSafe",
    "categoria": "Fundas y protección",
    "precio": null,
    "antes": null,
    "visible": false,
    "imagenes": [
      "img/funda-magsafe-1.jpg",
      "img/funda-magsafe-2.jpg",
      "img/funda-magsafe-3.jpg",
      "img/funda-magsafe-4.jpg"
    ],
    "descripcion": "",
    "stock": true
  },
  {
    "id": "protector-camara",
    "nombre": "Protector de cámara iPhone · Plateado",
    "categoria": "Fundas y protección",
    "precio": 23900,
    "antes": null,
    "visible": true,
    "imagenes": [
      "img/protector-camara-1.jpg",
      "img/protector-camara-2.jpg",
      "img/protector-camara-3.jpg",
      "img/protector-camara-4.jpg",
      "img/protector-camara-5.jpg",
      "img/protector-camara-6.jpg",
      "img/protector-camara-7.jpg"
    ],
    "descripcion": "",
    "stock": true
  },
  {
    "id": "protector-camara-negro",
    "nombre": "Protector de cámara iPhone · Negro",
    "categoria": "Fundas y protección",
    "precio": 23900,
    "antes": null,
    "visible": true,
    "imagenes": [
      "img/protector-camara-negro-1.jpg",
      "img/protector-camara-negro-2.jpg",
      "img/protector-camara-negro-3.jpg",
      "img/protector-camara-negro-4.jpg",
      "img/protector-camara-negro-5.jpg",
      "img/protector-camara-negro-6.jpg"
    ],
    "descripcion": "",
    "stock": true
  },
  {
    "id": "vidrio-antiespia",
    "nombre": "Vidrio templado antiespía",
    "categoria": "Fundas y protección",
    "precio": 25900,
    "antes": null,
    "visible": true,
    "imagenes": [
      "img/vidrio-antiespia-1.jpg",
      "img/vidrio-antiespia-2.jpg",
      "img/vidrio-antiespia-3.jpg"
    ],
    "descripcion": "",
    "stock": true
  }
];
