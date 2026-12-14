/**
 * ============================================================================
 * CONFIGURACIÓN DE LA TIENDA Y CATÁLOGO DE PRODUCTOS
 * Edita este archivo para cambiar el nombre, WhatsApp, redes sociales o productos.
 * ============================================================================
 */

const STORE_CONFIG = {
  name: "Wanju Valerio",
  tagline: "Coleccionables, Dulces y Regalos",
  currency: "MXN",
  currencySymbol: "$",
  // Número de WhatsApp sin espacios ni símbolo + (incluye código de país, ej. 52 para México)
  whatsappNumber: "522761222946",
  whatsappDisplay: "+52 276 122 2946",
  whatsappHours: "Lun a Sáb · 10:00 – 20:00",
  advisorName: "Emanuel",
  // PIN privado para entrar al Modo Administradora (crear productos y editar imágenes)
  adminPin: "2946",
  social: {
    instagram: "https://instagram.com/tu_usuario",
    facebook: "https://facebook.com/tu_pagina",
    tiktok: "https://tiktok.com/@tu_usuario",
    youtube: "https://youtube.com/@tu_canal"
  }
};

/**
 * Lugares de entrega disponibles para el selector de "Tu cuenta".
 * "República Mexicana" siempre queda fijo hasta arriba y las zonas (Norte, Sur, Este, Oeste)
 * se muestran ordenadas alfabéticamente.
 */
const DELIVERY_LOCATIONS = {
  fixedTop: ["República Mexicana", "Libres"],
  zones: [
    {
      label: "Norte",
      places: [
        "Apizaco",
        "Atempan",
        "Chignautla",
        "Huamantla",
        "Teteles",
        "Teziutlán",
        "Tlatlauquitepec",
        "Tlaxcala",
        "Xiutetelco",
        "Zacapoaxtla",
        "Zaragoza"
      ]
    },
    {
      label: "Sur",
      places: [
        "Acatzingo",
        "Atlixco",
        "Cuapi Madero",
        "Huixcolotla",
        "Quecholac",
        "Tecamachalco",
        "Tehuacán"
      ]
    },
    {
      label: "Este",
      places: [
        "Cuapi Tlaxcala",
        "El Seco",
        "Oriental",
        "Perote",
        "Serdán",
        "Xalapa"
      ]
    },
    {
      label: "Oeste",
      places: [
        "Amozoc",
        "Cholula",
        "Grajales",
        "Loreto",
        "Nopalucan",
        "Periplaza",
        "Plaza Dorada",
        "San Pedro"
      ]
    }
  ]
};

/**
 * Estados de México para envíos a República Mexicana (exclusivo México)
 */
const MEXICO_STATES = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas"
];

/**
 * Categorías visibles debajo del banner
 */
const CATEGORIES = [
  { id: "todo", label: "Todo" },
  { id: "armables", label: "Armables" },
  { id: "dulces", label: "Dulces" },
  { id: "squishy", label: "Squishy" },
  { id: "juguetes", label: "Juguetes" },
  { id: "peluches", label: "Peluches" },
  { id: "tarjetas", label: "Tarjetas" },
  { id: "sorpresa", label: "Sorpresa" },
  { id: "kit-juguetes", label: "Kit de juguetes" }
];

/**
 * Catálogo completo de productos importado desde Excel
 */
const PRODUCTS = [
    {
        "id":  "prod-001",
        "sku":  "2775524037013",
        "title":  "(Minecraft mediano) 80pz",
        "category":  "armables",
        "price":  289,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable (Minecraft mediano) 80pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2775524037013",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-002",
        "sku":  "2336414116487",
        "title":  "[Minecraft ] mediano 100pz",
        "category":  "armables",
        "price":  449,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable [Minecraft ] mediano 100pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2336414116487",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-003",
        "sku":  "8168138197299",
        "title":  "Bote de 4",
        "category":  "juguetes",
        "price":  99,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Slime multicolor en frascos plastico con empaque cuadrado.",
        "specs":  [
                      {
                          "value":  "8168138197299",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-004",
        "sku":  "8168138196391",
        "title":  "Botellas moco de gorila",
        "category":  "juguetes",
        "price":  59,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Botella plastica transparente, liquido brillante, colores surtidos, tapa metalica.",
        "specs":  [
                      {
                          "value":  "8168138196391",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-005",
        "sku":  "6928287002859",
        "title":  "Burbuja Grande A-8-11",
        "category":  "juguetes",
        "price":  19,
        "stock":  18,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Burbujas en forma de astronauta.",
        "specs":  [
                      {
                          "value":  "6928287002859",
                          "label":  "Código"
                      },
                      {
                          "value":  "18 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-006",
        "sku":  "8199250793",
        "title":  "Burbuja mediana tiburón",
        "category":  "juguetes",
        "price":  16,
        "stock":  22,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Burbujas en forma de tiburon.",
        "specs":  [
                      {
                          "value":  "8199250793",
                          "label":  "Código"
                      },
                      {
                          "value":  "22 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-007",
        "sku":  "2026062122762",
        "title":  "Burbujas chica",
        "category":  "juguetes",
        "price":  12,
        "stock":  17,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Burbujas chiquitas con figuras de frutas.",
        "specs":  [
                      {
                          "value":  "2026062122762",
                          "label":  "Código"
                      },
                      {
                          "value":  "17 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-008",
        "sku":  "1000000035759",
        "title":  "Caballo E255",
        "category":  "peluches",
        "price":  130,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       },
                       {
                           "name":  "Blanco",
                           "hex":  "#F4EFEA"
                       }
                   ],
        "description":  "Peluche suave cafe y blanco, pequeno, forma de caballo.",
        "specs":  [
                      {
                          "value":  "1000000035759",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-009",
        "sku":  "WV-009",
        "title":  "Caja de estampas colores futbol",
        "category":  "tarjetas",
        "price":  99,
        "stock":  16,
        "badge":  null,
        "image":  "assets/images/tarjeta-binder.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Sobres dorados rectangulares de carton con jugadores de futbol.",
        "specs":  [
                      {
                          "value":  "WV-009",
                          "label":  "Código"
                      },
                      {
                          "value":  "16 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-010",
        "sku":  "6906839203428",
        "title":  "Caja galletas",
        "category":  "dulces",
        "price":  89,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Galleta redonda rellena, caja carton cafe, 55g.",
        "specs":  [
                      {
                          "value":  "6906839203428",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-011",
        "sku":  "WV-011",
        "title":  "Cangrejo de capas",
        "category":  "juguetes",
        "price":  39,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete divertido (Cangrejo de capas), excelente opción para regalar o coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-011",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-012",
        "sku":  "5890459012311",
        "title":  "Canicas",
        "category":  "juguetes",
        "price":  34,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Canicas de vidrio.",
        "specs":  [
                      {
                          "value":  "5890459012311",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-013",
        "sku":  "7500101302704",
        "title":  "Capibara blanco",
        "category":  "peluches",
        "price":  50,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-capibara.jpg",
        "colors":  [
                       {
                           "name":  "Blanco",
                           "hex":  "#F4EFEA"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Capibara blanco), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "7500101302704",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-014",
        "sku":  "7500101007470",
        "title":  "Capibara café con pollo",
        "category":  "peluches",
        "price":  50,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-capibara.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Capibara café con pollo), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "7500101007470",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-015",
        "sku":  "WV-015",
        "title":  "Capibara con capas",
        "category":  "juguetes",
        "price":  35,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete divertido (Capibara con capas), excelente opción para regalar o coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-015",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-016",
        "sku":  "7500101007692",
        "title":  "Capibara con flores",
        "category":  "peluches",
        "price":  50,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-capibara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Capibara con flores), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "7500101007692",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-017",
        "sku":  "WV-017",
        "title":  "Celular agua",
        "category":  "juguetes",
        "price":  9,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Plastico multicolor, forma de celular, con pantalla y botones.",
        "specs":  [
                      {
                          "value":  "WV-017",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-018",
        "sku":  "WV-018",
        "title":  "Chocolate estitable",
        "category":  "squishy",
        "price":  74,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Barra de chocolate estirable y huele a chocolate.",
        "specs":  [
                      {
                          "value":  "WV-018",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-019",
        "sku":  "6933661380119",
        "title":  "Chocolate snikers",
        "category":  "squishy",
        "price":  49,
        "stock":  14,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Son esciushi que huelen a chocolate y desestresantes.",
        "specs":  [
                      {
                          "value":  "6933661380119",
                          "label":  "Código"
                      },
                      {
                          "value":  "14 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-020",
        "sku":  "WV-020",
        "title":  "Chocolate squishy",
        "category":  "squishy",
        "price":  49,
        "stock":  3,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Squishy cafe color chocolate forma de barra y huele a chocolate.",
        "specs":  [
                      {
                          "value":  "WV-020",
                          "label":  "Código"
                      },
                      {
                          "value":  "3 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-021",
        "sku":  "6928287003092",
        "title":  "Coche tracción WJ-26",
        "category":  "juguetes",
        "price":  57,
        "stock":  7,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Coche de atracción.",
        "specs":  [
                      {
                          "value":  "6928287003092",
                          "label":  "Código"
                      },
                      {
                          "value":  "7 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-022",
        "sku":  "6879433260077",
        "title":  "Coches colores",
        "category":  "juguetes",
        "price":  9,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Juguete escuishi multicolor de goma, forma de carro, pequeño.",
        "specs":  [
                      {
                          "value":  "6879433260077",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-023",
        "sku":  "6879433260053",
        "title":  "Coches lámina",
        "category":  "juguetes",
        "price":  12,
        "stock":  24,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Autos metalicos pequenos multicolor en empaque plastico.",
        "specs":  [
                      {
                          "value":  "6879433260053",
                          "label":  "Código"
                      },
                      {
                          "value":  "24 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-024",
        "sku":  "1000000023978",
        "title":  "Conejo sleep",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Conejo sleep), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "1000000023978",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-025",
        "sku":  "6951668701218",
        "title":  "Crujiente",
        "category":  "dulces",
        "price":  49,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Botana como de albergon muy crujiente.",
        "specs":  [
                      {
                          "value":  "6951668701218",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-026",
        "sku":  "6982026228139",
        "title":  "Cubo colores",
        "category":  "juguetes",
        "price":  49,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Cubo de rubic.",
        "specs":  [
                      {
                          "value":  "6982026228139",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-027",
        "sku":  "6982026228092",
        "title":  "Cubo curvo colores",
        "category":  "juguetes",
        "price":  59,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Cubo de rubí triangular.",
        "specs":  [
                      {
                          "value":  "6982026228092",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-028",
        "sku":  "1000000019445",
        "title":  "Delfín K197",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Blanco",
                           "hex":  "#F4EFEA"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche gris y blanco, suave, forma de delfin, pequena.",
        "specs":  [
                      {
                          "value":  "1000000019445",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-029",
        "sku":  "6928287004679",
        "title":  "Dinosaurio bailarín WJ 42",
        "category":  "juguetes",
        "price":  45,
        "stock":  9,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dinosaurio bailarín.",
        "specs":  [
                      {
                          "value":  "6928287004679",
                          "label":  "Código"
                      },
                      {
                          "value":  "9 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-030",
        "sku":  "019649518005",
        "title":  "Dona",
        "category":  "squishy",
        "price":  24,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dona de escuishi.",
        "specs":  [
                      {
                          "value":  "019649518005",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-031",
        "sku":  "5202011349498",
        "title":  "Donas escuishi",
        "category":  "squishy",
        "price":  67,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Donas escuishi), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "5202011349498",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-032",
        "sku":  "6975043140096",
        "title":  "Dulce Cáritas",
        "category":  "dulces",
        "price":  5,
        "stock":  17,
        "badge":  null,
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Gomitas surtidas en frasco plastico transparente con tapa blanca.",
        "specs":  [
                      {
                          "value":  "6975043140096",
                          "label":  "Código"
                      },
                      {
                          "value":  "17 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-033",
        "sku":  "6920952767117",
        "title":  "Dulce fresa",
        "category":  "dulces",
        "price":  15,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Bolsa plastica pequena sabor fresa.",
        "specs":  [
                      {
                          "value":  "6920952767117",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-034",
        "sku":  "6920952762044",
        "title":  "Dulce Goma cereza",
        "category":  "dulces",
        "price":  15,
        "stock":  8,
        "badge":  null,
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Rojo",
                           "hex":  "#E05A5A"
                       }
                   ],
        "description":  "Caramelo rosado en bolsa plastica mediana.",
        "specs":  [
                      {
                          "value":  "6920952762044",
                          "label":  "Código"
                      },
                      {
                          "value":  "8 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-035",
        "sku":  "6920952712087",
        "title":  "Dulce Goma Coca",
        "category":  "dulces",
        "price":  15,
        "stock":  4,
        "badge":  null,
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Gomitas.",
        "specs":  [
                      {
                          "value":  "6920952712087",
                          "label":  "Código"
                      },
                      {
                          "value":  "4 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-036",
        "sku":  "9588871321048",
        "title":  "Dulce goma uva",
        "category":  "dulces",
        "price":  66,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       },
                       {
                           "name":  "Morado",
                           "hex":  "#A583E6"
                       }
                   ],
        "description":  "Gelatina verde sabor uva en cubos, empaque plastico.",
        "specs":  [
                      {
                          "value":  "9588871321048",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-037",
        "sku":  "6936003512414",
        "title":  "Dulce gomas niño",
        "category":  "dulces",
        "price":  15,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rojo",
                           "hex":  "#E05A5A"
                       }
                   ],
        "description":  "Caramelos rojos bolsa plastica mediana.",
        "specs":  [
                      {
                          "value":  "6936003512414",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-038",
        "sku":  "9589132003765",
        "title":  "Dulce paquete café",
        "category":  "dulces",
        "price":  66,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Delicioso producto de dulcería (Dulce paquete café), ideal para disfrutar o compartir.",
        "specs":  [
                      {
                          "value":  "9589132003765",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-039",
        "sku":  "9588871321031",
        "title":  "Dulce paquete goma fresa",
        "category":  "dulces",
        "price":  66,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Escuishi rosa sabor fresa en cubos plastico.",
        "specs":  [
                      {
                          "value":  "9588871321031",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-040",
        "sku":  "9588871321024",
        "title":  "Dulce paquete mango",
        "category":  "dulces",
        "price":  66,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Amarillo / Dorado",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dulce amarillo sabor mango en piezas suaves.",
        "specs":  [
                      {
                          "value":  "9588871321024",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-041",
        "sku":  "6924546002189",
        "title":  "Dulce Pepa Pig",
        "category":  "dulces",
        "price":  49,
        "stock":  4,
        "badge":  null,
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Vaso plastico rosa con tapa y popote.",
        "specs":  [
                      {
                          "value":  "6924546002189",
                          "label":  "Código"
                      },
                      {
                          "value":  "4 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-042",
        "sku":  "6925861531149",
        "title":  "Dulce Tubo morado",
        "category":  "dulces",
        "price":  15,
        "stock":  15,
        "badge":  null,
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Morado",
                           "hex":  "#A583E6"
                       }
                   ],
        "description":  "Dulce morado en envoltura plastica alargada.",
        "specs":  [
                      {
                          "value":  "6925861531149",
                          "label":  "Código"
                      },
                      {
                          "value":  "15 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-043",
        "sku":  "WV-043",
        "title":  "Dumpling",
        "category":  "squishy",
        "price":  26,
        "stock":  8,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Dumpling), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-043",
                          "label":  "Código"
                      },
                      {
                          "value":  "8 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-044",
        "sku":  "WV-044",
        "title":  "Dumpling  hidrógel",
        "category":  "squishy",
        "price":  39,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Dumpling de bolitas de hidrogel de colores diferentes con luz.",
        "specs":  [
                      {
                          "value":  "WV-044",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-045",
        "sku":  "WV-045",
        "title":  "Dumpling bolitas color iguales",
        "category":  "squishy",
        "price":  39,
        "stock":  3,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dumpling de bolitas de gel con luz.",
        "specs":  [
                      {
                          "value":  "WV-045",
                          "label":  "Código"
                      },
                      {
                          "value":  "3 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-046",
        "sku":  "WV-046",
        "title":  "Dumpling Duro",
        "category":  "squishy",
        "price":  49,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dumpling un poco duro.",
        "specs":  [
                      {
                          "value":  "WV-046",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-047",
        "sku":  "6803789226029",
        "title":  "Dumpling guerreras",
        "category":  "squishy",
        "price":  49,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dumpling de las guerreras kpop el material es como de espuma.",
        "specs":  [
                      {
                          "value":  "6803789226029",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-048",
        "sku":  "WV-048",
        "title":  "Dumpling Marvel",
        "category":  "squishy",
        "price":  39,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dumpling de espuma de marvel.",
        "specs":  [
                      {
                          "value":  "WV-048",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-049",
        "sku":  "WV-049",
        "title":  "Dumpling unicornio",
        "category":  "squishy",
        "price":  39,
        "stock":  4,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dumpling de unicornio con bolitas de hidrogel todas del mismo color con luz.",
        "specs":  [
                      {
                          "value":  "WV-049",
                          "label":  "Código"
                      },
                      {
                          "value":  "4 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-050",
        "sku":  "WV-050",
        "title":  "Dumplinh luz",
        "category":  "squishy",
        "price":  49,
        "stock":  23,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Dumplinh luz), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-050",
                          "label":  "Código"
                      },
                      {
                          "value":  "23 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-051",
        "sku":  "6952452456239",
        "title":  "Dumplinh stick",
        "category":  "squishy",
        "price":  44,
        "stock":  7,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Dumpling de lilo y stich es un poco duro.",
        "specs":  [
                      {
                          "value":  "6952452456239",
                          "label":  "Código"
                      },
                      {
                          "value":  "7 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-052",
        "sku":  "1000000037616",
        "title":  "Elefante K020",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche gris con ropa azul y gorro azul, suave, sentado.",
        "specs":  [
                      {
                          "value":  "1000000037616",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-053",
        "sku":  "1000000033274",
        "title":  "Elefante rosa",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Elefante rosa), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "1000000033274",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-054",
        "sku":  "WV-054",
        "title":  "Estampas futbol sobre tira",
        "category":  "tarjetas",
        "price":  13,
        "stock":  48,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Tarjetas colecionables de jugadores.",
        "specs":  [
                      {
                          "value":  "WV-054",
                          "label":  "Código"
                      },
                      {
                          "value":  "48 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-055",
        "sku":  "WV-055",
        "title":  "Estampas sobre dragón bol",
        "category":  "tarjetas",
        "price":  10,
        "stock":  35,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Tarjetas tematicas de dragon bol.",
        "specs":  [
                      {
                          "value":  "WV-055",
                          "label":  "Código"
                      },
                      {
                          "value":  "35 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-056",
        "sku":  "WV-056",
        "title":  "Filas luz AA-26",
        "category":  "juguetes",
        "price":  55,
        "stock":  3,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rojo",
                           "hex":  "#E05A5A"
                       }
                   ],
        "description":  "Plastico rojo y transparente, forma redonda con cúpula.",
        "specs":  [
                      {
                          "value":  "WV-056",
                          "label":  "Código"
                      },
                      {
                          "value":  "3 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-057",
        "sku":  "25761597",
        "title":  "Fomy moldeable",
        "category":  "juguetes",
        "price":  20,
        "stock":  34,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Fomi moldeable en envases de círculos.",
        "specs":  [
                      {
                          "value":  "25761597",
                          "label":  "Código"
                      },
                      {
                          "value":  "34 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-058",
        "sku":  "WV-058",
        "title":  "Frutas escuishi",
        "category":  "squishy",
        "price":  49,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Frutas escuishi), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-058",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-059",
        "sku":  "6958847101067",
        "title":  "Galleta",
        "category":  "dulces",
        "price":  5,
        "stock":  28,
        "badge":  null,
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       },
                       {
                           "name":  "Blanco",
                           "hex":  "#F4EFEA"
                       }
                   ],
        "description":  "Dulce cafe y blanco en piezas rectangulares, empaque plastico.",
        "specs":  [
                      {
                          "value":  "6958847101067",
                          "label":  "Código"
                      },
                      {
                          "value":  "28 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-060",
        "sku":  "6901668005946",
        "title":  "Galleta oreo",
        "category":  "dulces",
        "price":  69,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Delicioso producto de dulcería (Galleta oreo), ideal para disfrutar o compartir.",
        "specs":  [
                      {
                          "value":  "6901668005946",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-061",
        "sku":  "6901668005939",
        "title":  "Galleta oreo verde rosa",
        "category":  "dulces",
        "price":  69,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Delicioso producto de dulcería (Galleta oreo verde rosa), ideal para disfrutar o compartir.",
        "specs":  [
                      {
                          "value":  "6901668005939",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-062",
        "sku":  "6909995101119",
        "title":  "Galletas bolsa",
        "category":  "dulces",
        "price":  10,
        "stock":  9,
        "badge":  null,
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Crema",
                           "hex":  "#EBD9BF"
                       }
                   ],
        "description":  "Galleta dulce rellena color beige en bolsa plastica.",
        "specs":  [
                      {
                          "value":  "6909995101119",
                          "label":  "Código"
                      },
                      {
                          "value":  "9 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-063",
        "sku":  "6926475204344",
        "title":  "Gelatina",
        "category":  "dulces",
        "price":  10,
        "stock":  9,
        "badge":  null,
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Bolsa plastica transparente con dulces surtidos pequenos.",
        "specs":  [
                      {
                          "value":  "6926475204344",
                          "label":  "Código"
                      },
                      {
                          "value":  "9 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-064",
        "sku":  "8168138000995",
        "title":  "Globos de agua",
        "category":  "juguetes",
        "price":  39,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Globos que los conectas al grifo y se llenan solos son 111pz como para hacer guerras de agua.",
        "specs":  [
                      {
                          "value":  "8168138000995",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-065",
        "sku":  "6920260628001",
        "title":  "Gusano Cáritas",
        "category":  "juguetes",
        "price":  20,
        "stock":  18,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       }
                   ],
        "description":  "Cuerda azul plastica en carrete redondo.",
        "specs":  [
                      {
                          "value":  "6920260628001",
                          "label":  "Código"
                      },
                      {
                          "value":  "18 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-066",
        "sku":  "WV-066",
        "title":  "gusano caritas pequeño",
        "category":  "juguetes",
        "price":  5,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete divertido (gusano caritas pequeño), excelente opción para regalar o coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-066",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-067",
        "sku":  "6926012610041",
        "title":  "Gusano chico",
        "category":  "juguetes",
        "price":  12,
        "stock":  23,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Plastico multicolor cilindrico con diseño de carita feliz.",
        "specs":  [
                      {
                          "value":  "6926012610041",
                          "label":  "Código"
                      },
                      {
                          "value":  "23 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-068",
        "sku":  "8226546513459",
        "title":  "Hamburguesa",
        "category":  "squishy",
        "price":  49,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Escuishi en forma de hamburgesa.",
        "specs":  [
                      {
                          "value":  "8226546513459",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-069",
        "sku":  "WV-069",
        "title":  "Helado escuishi",
        "category":  "squishy",
        "price":  49,
        "stock":  15,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Helado escuishi), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-069",
                          "label":  "Código"
                      },
                      {
                          "value":  "15 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-070",
        "sku":  "6902026303117",
        "title":  "Helado nenenle",
        "category":  "squishy",
        "price":  12,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Helado nenenle), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "6902026303117",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-071",
        "sku":  "6933669150882",
        "title":  "Helicóptero",
        "category":  "juguetes",
        "price":  169,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Negro",
                           "hex":  "#2F2B2C"
                       }
                   ],
        "description":  "Helicoptero negro y azul de plastico con aspas.",
        "specs":  [
                      {
                          "value":  "6933669150882",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-072",
        "sku":  "6933669202369",
        "title":  "Huevo dinosaurio",
        "category":  "juguetes",
        "price":  19,
        "stock":  11,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Son huecos que si los pones en agua se hacen  grandes.",
        "specs":  [
                      {
                          "value":  "6933669202369",
                          "label":  "Código"
                      },
                      {
                          "value":  "11 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-073",
        "sku":  "7954321300796",
        "title":  "Huevo Minecraft",
        "category":  "juguetes",
        "price":  39,
        "stock":  4,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Caja sorpresa del videoguego minecraft.",
        "specs":  [
                      {
                          "value":  "7954321300796",
                          "label":  "Código"
                      },
                      {
                          "value":  "4 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-074",
        "sku":  "WV-074",
        "title":  "Juguete de armar truck",
        "category":  "juguetes",
        "price":  12,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete para armar.",
        "specs":  [
                      {
                          "value":  "WV-074",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-075",
        "sku":  "6942229856560",
        "title":  "Juguete guiratorio",
        "category":  "juguetes",
        "price":  34,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete giratorio con luz y música.",
        "specs":  [
                      {
                          "value":  "6942229856560",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-076",
        "sku":  "WV-076",
        "title":  "Labubu sorpresa",
        "category":  "juguetes",
        "price":  69,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Muñeco suave multicolor con malla y liston.",
        "specs":  [
                      {
                          "value":  "WV-076",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-077",
        "sku":  "6931874054100",
        "title":  "Llavero",
        "category":  "squishy",
        "price":  10,
        "stock":  30,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Llaveros de dumpling.",
        "specs":  [
                      {
                          "value":  "6931874054100",
                          "label":  "Código"
                      },
                      {
                          "value":  "30 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-078",
        "sku":  "WV-078",
        "title":  "Llavero  dumpling",
        "category":  "squishy",
        "price":  10,
        "stock":  30,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Llaveros de dumpling.",
        "specs":  [
                      {
                          "value":  "WV-078",
                          "label":  "Código"
                      },
                      {
                          "value":  "30 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-079",
        "sku":  "1000000035193",
        "title":  "Lobo G228",
        "category":  "peluches",
        "price":  130,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Blanco",
                           "hex":  "#F4EFEA"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche gris y blanco de felpa, pequeño, con hueso.",
        "specs":  [
                      {
                          "value":  "1000000035193",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-080",
        "sku":  "8199251065",
        "title":  "Manos",
        "category":  "juguetes",
        "price":  9,
        "stock":  40,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Manitas estirables.",
        "specs":  [
                      {
                          "value":  "8199251065",
                          "label":  "Código"
                      },
                      {
                          "value":  "40 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-081",
        "sku":  "WV-081",
        "title":  "Mantequilla Navidad",
        "category":  "squishy",
        "price":  45,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       }
                   ],
        "description":  "Escuishi suave azul con estampado navideño y forma rectangular.",
        "specs":  [
                      {
                          "value":  "WV-081",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-082",
        "sku":  "WV-082",
        "title":  "Mantequilla normal",
        "category":  "squishy",
        "price":  39,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Mantequilla escuishi normal.",
        "specs":  [
                      {
                          "value":  "WV-082",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-083",
        "sku":  "WV-083",
        "title":  "Mantequilla rosa",
        "category":  "squishy",
        "price":  49,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Mantequilla escuishi de fresa.",
        "specs":  [
                      {
                          "value":  "WV-083",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-084",
        "sku":  "WV-084",
        "title":  "Messi y cristiano oro y colores",
        "category":  "tarjetas",
        "price":  20,
        "stock":  40,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Tarjetas de futbolistas messi y ronaldo.",
        "specs":  [
                      {
                          "value":  "WV-084",
                          "label":  "Código"
                      },
                      {
                          "value":  "40 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-085",
        "sku":  "2705713938968",
        "title":  "Minecraft caja grande 108 pz",
        "category":  "armables",
        "price":  449,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable Minecraft caja grande 108 pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2705713938968",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-086",
        "sku":  "2653804303297",
        "title":  "Minecraft gigante 200pz",
        "category":  "armables",
        "price":  429,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable Minecraft gigante 200pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2653804303297",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-087",
        "sku":  "2283364502658",
        "title":  "Minecraft Gigante/ 150 pz",
        "category":  "armables",
        "price":  489,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable Minecraft Gigante/ 150 pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2283364502658",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-088",
        "sku":  "2181434153475",
        "title":  "MINECRAFT MEDIANO 57 pz",
        "category":  "armables",
        "price":  269,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable MINECRAFT MEDIANO 57 pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2181434153475",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-089",
        "sku":  "2466214222535",
        "title":  "Minecraft mini 27pz",
        "category":  "armables",
        "price":  166,
        "stock":  3,
        "badge":  null,
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable Minecraft mini 27pz ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2466214222535",
                          "label":  "Código"
                      },
                      {
                          "value":  "3 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-090",
        "sku":  "2336414013618",
        "title":  "minecraft pequeño de tapa metal",
        "category":  "armables",
        "price":  179,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/armable-ramen.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Set armable minecraft pequeño de tapa metal ideal para coleccionar, construir y regalar.",
        "specs":  [
                      {
                          "value":  "2336414013618",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-091",
        "sku":  "1000000035261",
        "title":  "Mono con overol",
        "category":  "peluches",
        "price":  130,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Mono con overol), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "1000000035261",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-092",
        "sku":  "WV-092",
        "title":  "Muñeco chinos",
        "category":  "squishy",
        "price":  24,
        "stock":  11,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Muñeco chinos), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-092",
                          "label":  "Código"
                      },
                      {
                          "value":  "11 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-093",
        "sku":  "WV-093",
        "title":  "Muñeco navidad cochre",
        "category":  "juguetes",
        "price":  44,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Muñecos de navidad para carros.",
        "specs":  [
                      {
                          "value":  "WV-093",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-094",
        "sku":  "6915406171657",
        "title":  "Muñecos pop",
        "category":  "juguetes",
        "price":  77,
        "stock":  9,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Muñeco coleccionable.",
        "specs":  [
                      {
                          "value":  "6915406171657",
                          "label":  "Código"
                      },
                      {
                          "value":  "9 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-095",
        "sku":  "8620008880354",
        "title":  "Muñecos pop Minecraft",
        "category":  "juguetes",
        "price":  77,
        "stock":  15,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete coleccionable.",
        "specs":  [
                      {
                          "value":  "8620008880354",
                          "label":  "Código"
                      },
                      {
                          "value":  "15 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-096",
        "sku":  "6936658287354",
        "title":  "Mystery Box",
        "category":  "squishy",
        "price":  29,
        "stock":  8,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Mystery Box), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "6936658287354",
                          "label":  "Código"
                      },
                      {
                          "value":  "8 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-097",
        "sku":  "6325658966664",
        "title":  "Nee Doh escuishi",
        "category":  "squishy",
        "price":  24,
        "stock":  24,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Figura suave translúcida multicolor de plastico chico.",
        "specs":  [
                      {
                          "value":  "6325658966664",
                          "label":  "Código"
                      },
                      {
                          "value":  "24 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-098",
        "sku":  "WV-098",
        "title":  "Oros",
        "category":  "squishy",
        "price":  39,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Amarillo / Dorado",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Barra de oro desestresante.",
        "specs":  [
                      {
                          "value":  "WV-098",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-099",
        "sku":  "WV-099",
        "title":  "Oso - Verde",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Peluche suave de colores, relleno esponjoso, forma de oso.",
        "specs":  [
                      {
                          "value":  "WV-099",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-100",
        "sku":  "WV-100",
        "title":  "Oso - Rosa",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Peluche suave de colores, relleno esponjoso, forma de oso.",
        "specs":  [
                      {
                          "value":  "WV-100",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-101",
        "sku":  "WV-101",
        "title":  "Oso - Amarillo",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Peluche suave de colores, relleno esponjoso, forma de oso.",
        "specs":  [
                      {
                          "value":  "WV-101",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-102",
        "sku":  "WV-102",
        "title":  "Oso - Rosa fuerte",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Peluche suave de colores, relleno esponjoso, forma de oso.",
        "specs":  [
                      {
                          "value":  "WV-102",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-103",
        "sku":  "1000000033762",
        "title":  "Oso bufanda B201",
        "category":  "peluches",
        "price":  130,
        "stock":  3,
        "badge":  null,
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rojo",
                           "hex":  "#E05A5A"
                       },
                       {
                           "name":  "Crema",
                           "hex":  "#EBD9BF"
                       }
                   ],
        "description":  "Peluche beige suave con bufanda roja tejida.",
        "specs":  [
                      {
                          "value":  "1000000033762",
                          "label":  "Código"
                      },
                      {
                          "value":  "3 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-104",
        "sku":  "1000000037586",
        "title":  "Oso café con falda café",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       },
                       {
                           "name":  "Crema",
                           "hex":  "#EBD9BF"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche beige con vestido gris y azul, suave, mediano.",
        "specs":  [
                      {
                          "value":  "1000000037586",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-105",
        "sku":  "1000000037388",
        "title":  "Oso con suéter café",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Oso con suéter café), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "1000000037388",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-106",
        "sku":  "WV-106",
        "title":  "Oso overol gris B243/B",
        "category":  "peluches",
        "price":  130,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche cafe y gris, suave, pequeno, con gorro y overol.",
        "specs":  [
                      {
                          "value":  "WV-106",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-107",
        "sku":  "1000000038231",
        "title":  "Oso peludo café claro con rosa",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Oso de peluche cafe con ropa rayada y moño rosa.",
        "specs":  [
                      {
                          "value":  "1000000038231",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-108",
        "sku":  "1000000004205",
        "title":  "Oso son rallas rosa",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Oso son rallas rosa), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "1000000004205",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-109",
        "sku":  "1000000037371",
        "title":  "Oso suéter rayado B899",
        "category":  "peluches",
        "price":  130,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Peluche cafe suave con playera rayada.",
        "specs":  [
                      {
                          "value":  "1000000037371",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-110",
        "sku":  "WV-110",
        "title":  "Osos estirable luz",
        "category":  "juguetes",
        "price":  24,
        "stock":  7,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Oso estirable con luz.",
        "specs":  [
                      {
                          "value":  "WV-110",
                          "label":  "Código"
                      },
                      {
                          "value":  "7 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-111",
        "sku":  "6901845045062",
        "title":  "Palitos galleta",
        "category":  "dulces",
        "price":  59,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/dulce-paletas.jpg",
        "colors":  [
                       {
                           "name":  "Rojo",
                           "hex":  "#E05A5A"
                       },
                       {
                           "name":  "Café",
                           "hex":  "#9B6843"
                       }
                   ],
        "description":  "Galleta cubierta de chocolate en caja roja alargada.",
        "specs":  [
                      {
                          "value":  "6901845045062",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-112",
        "sku":  "6909995103687",
        "title":  "Palomitas",
        "category":  "dulces",
        "price":  36,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/dulce-gomitas.jpg",
        "colors":  [
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Bolsa plastica verde con botana crujiente.",
        "specs":  [
                      {
                          "value":  "6909995103687",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-113",
        "sku":  "6952414558810",
        "title":  "PAPA ESCUISI",
        "category":  "squishy",
        "price":  49,
        "stock":  9,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (PAPA ESCUISI), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "6952414558810",
                          "label":  "Código"
                      },
                      {
                          "value":  "9 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-114",
        "sku":  "8199250734",
        "title":  "Paquete colores fomy moldeable",
        "category":  "juguetes",
        "price":  20,
        "stock":  4,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Fomi moldeable multicolor en barra plastica.",
        "specs":  [
                      {
                          "value":  "8199250734",
                          "label":  "Código"
                      },
                      {
                          "value":  "4 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-115",
        "sku":  "6954981400912",
        "title":  "Pelota billar y letras",
        "category":  "juguetes",
        "price":  9,
        "stock":  24,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Pelota  de espuma de billar y letras.",
        "specs":  [
                      {
                          "value":  "6954981400912",
                          "label":  "Código"
                      },
                      {
                          "value":  "24 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-116",
        "sku":  "1000000034738",
        "title":  "Pingüino amarillo Q115",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Amarillo / Dorado",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Blanco",
                           "hex":  "#F4EFEA"
                       },
                       {
                           "name":  "Negro",
                           "hex":  "#2F2B2C"
                       }
                   ],
        "description":  "Peluche blanco y negro con gorro y bufanda mostaza.",
        "specs":  [
                      {
                          "value":  "1000000034738",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-117",
        "sku":  "1000000038286",
        "title":  "Pingüino gris fuerte",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche de felpa gris y azul con gorrito y overol.",
        "specs":  [
                      {
                          "value":  "1000000038286",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-118",
        "sku":  "1000000033267",
        "title":  "Pingüino gris fuerte con azul",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Pingüino gris fuerte con azul), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "1000000033267",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-119",
        "sku":  "6904345375721",
        "title":  "Pistola Ak47",
        "category":  "juguetes",
        "price":  350,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete divertido (Pistola Ak47), excelente opción para regalar o coleccionar.",
        "specs":  [
                      {
                          "value":  "6904345375721",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-120",
        "sku":  "6933669193599",
        "title":  "Pollo grande",
        "category":  "juguetes",
        "price":  59,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Pollo que hace sonidos como parecido a un silvato.",
        "specs":  [
                      {
                          "value":  "6933669193599",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-121",
        "sku":  "6933669193582",
        "title":  "Pollo mediano",
        "category":  "juguetes",
        "price":  29,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Pollo que hace sonidos como parecido a un silvato.",
        "specs":  [
                      {
                          "value":  "6933669193582",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-122",
        "sku":  "6933669193575",
        "title":  "Pollo pequeño",
        "category":  "juguetes",
        "price":  14,
        "stock":  5,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Pollo que hace sonidos como parecido a un silvato.",
        "specs":  [
                      {
                          "value":  "6933669193575",
                          "label":  "Código"
                      },
                      {
                          "value":  "5 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-123",
        "sku":  "8168138060296",
        "title":  "Pollos",
        "category":  "juguetes",
        "price":  35,
        "stock":  11,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Son pollos con luz.",
        "specs":  [
                      {
                          "value":  "8168138060296",
                          "label":  "Código"
                      },
                      {
                          "value":  "11 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-124",
        "sku":  "6933662295214",
        "title":  "Pulpo bolas",
        "category":  "juguetes",
        "price":  29,
        "stock":  0,
        "badge":  "Agotado",
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Pulpos de escuishi.",
        "specs":  [
                      {
                          "value":  "6933662295214",
                          "label":  "Código"
                      },
                      {
                          "value":  "Sin existencia (consulta reposición)",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-125",
        "sku":  "WV-125",
        "title":  "Queso",
        "category":  "squishy",
        "price":  39,
        "stock":  3,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Amarillo / Dorado",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Esquishi amarillo forma de queso, material suave y desestresante.",
        "specs":  [
                      {
                          "value":  "WV-125",
                          "label":  "Código"
                      },
                      {
                          "value":  "3 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-126",
        "sku":  "5690166027147",
        "title":  "Serpentina en spray",
        "category":  "juguetes",
        "price":  34,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Serpentina en Sprite.",
        "specs":  [
                      {
                          "value":  "5690166027147",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-127",
        "sku":  "WV-127",
        "title":  "Slim con Dumpling",
        "category":  "squishy",
        "price":  59,
        "stock":  8,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Slim con Dumpling), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-127",
                          "label":  "Código"
                      },
                      {
                          "value":  "8 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-128",
        "sku":  "8168138111981",
        "title":  "Slime leon",
        "category":  "juguetes",
        "price":  12,
        "stock":  17,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Slim en forma de león.",
        "specs":  [
                      {
                          "value":  "8168138111981",
                          "label":  "Código"
                      },
                      {
                          "value":  "17 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-129",
        "sku":  "8199251698",
        "title":  "Slime rectangular",
        "category":  "juguetes",
        "price":  24,
        "stock":  32,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Fomi moldeable rectangular.",
        "specs":  [
                      {
                          "value":  "8199251698",
                          "label":  "Código"
                      },
                      {
                          "value":  "32 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-130",
        "sku":  "WV-130",
        "title":  "Snack box acuishi dulces",
        "category":  "squishy",
        "price":  67,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       },
                       {
                           "name":  "Amarillo",
                           "hex":  "#F4C542"
                       },
                       {
                           "name":  "Azul",
                           "hex":  "#6DA9E4"
                       },
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Juguete flexible multicolor de plastico blando, forma de dulce.",
        "specs":  [
                      {
                          "value":  "WV-130",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-131",
        "sku":  "7954321900415",
        "title":  "Sobre futbol oro",
        "category":  "tarjetas",
        "price":  39,
        "stock":  15,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Amarillo / Dorado",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Tarjetas coleccionables de futbol.",
        "specs":  [
                      {
                          "value":  "7954321900415",
                          "label":  "Código"
                      },
                      {
                          "value":  "15 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-132",
        "sku":  "WV-132",
        "title":  "Sobres futbol plata",
        "category":  "tarjetas",
        "price":  39,
        "stock":  15,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Gris / Plata",
                           "hex":  "#A3A7AE"
                       }
                   ],
        "description":  "Tarjetas de futbol colecionables.",
        "specs":  [
                      {
                          "value":  "WV-132",
                          "label":  "Código"
                      },
                      {
                          "value":  "15 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-133",
        "sku":  "6970299986580",
        "title":  "Sorpresa guerreras",
        "category":  "juguetes",
        "price":  59,
        "stock":  4,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Sorpresas de las guerreras kpop.",
        "specs":  [
                      {
                          "value":  "6970299986580",
                          "label":  "Código"
                      },
                      {
                          "value":  "4 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-134",
        "sku":  "6935486648955",
        "title":  "Squeez ball",
        "category":  "squishy",
        "price":  49,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (Squeez ball), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "6935486648955",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-135",
        "sku":  "2773575032582",
        "title":  "SQUEEZEE BALL",
        "category":  "squishy",
        "price":  49,
        "stock":  10,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Squishy suave y desestresante (SQUEEZEE BALL), perfecto para apretar y coleccionar.",
        "specs":  [
                      {
                          "value":  "2773575032582",
                          "label":  "Código"
                      },
                      {
                          "value":  "10 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-136",
        "sku":  "WV-136",
        "title":  "Stich - Verde",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Verde",
                           "hex":  "#7CC48E"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Stich - Verde), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "WV-136",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-137",
        "sku":  "WV-137",
        "title":  "Stich - Rosa",
        "category":  "peluches",
        "price":  130,
        "stock":  1,
        "badge":  "Últimas pzas",
        "image":  "assets/images/peluche-osito.jpg",
        "colors":  [
                       {
                           "name":  "Rosa",
                           "hex":  "#F4A4B8"
                       }
                   ],
        "description":  "Peluche suave y esponjoso (Stich - Rosa), ideal para regalo o colección.",
        "specs":  [
                      {
                          "value":  "WV-137",
                          "label":  "Código"
                      },
                      {
                          "value":  "1 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-138",
        "sku":  "WV-138",
        "title":  "Stress Relief - Oso",
        "category":  "squishy",
        "price":  29,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Crema",
                           "hex":  "#EBD9BF"
                       }
                   ],
        "description":  "Espuma suave color crema forma de pan cuadrado.",
        "specs":  [
                      {
                          "value":  "WV-138",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-139",
        "sku":  "WV-139",
        "title":  "Stress Relief - Queso",
        "category":  "squishy",
        "price":  29,
        "stock":  12,
        "badge":  null,
        "image":  "assets/images/squishy-patita.jpg",
        "colors":  [
                       {
                           "name":  "Crema",
                           "hex":  "#EBD9BF"
                       }
                   ],
        "description":  "Espuma suave color crema forma de pan cuadrado.",
        "specs":  [
                      {
                          "value":  "WV-139",
                          "label":  "Código"
                      },
                      {
                          "value":  "12 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-140",
        "sku":  "WV-140",
        "title":  "Tarjeta FIFA 365 Lamine yamal",
        "category":  "tarjetas",
        "price":  15,
        "stock":  20,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Tarjetas de lamine yamal.",
        "specs":  [
                      {
                          "value":  "WV-140",
                          "label":  "Código"
                      },
                      {
                          "value":  "20 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-141",
        "sku":  "WV-141",
        "title":  "Tarjetas solas",
        "category":  "tarjetas",
        "price":  4,
        "stock":  1040,
        "badge":  null,
        "image":  "assets/images/tarjeta-sobre.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Tarjetas de futbolistas.",
        "specs":  [
                      {
                          "value":  "WV-141",
                          "label":  "Código"
                      },
                      {
                          "value":  "1040 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-142",
        "sku":  "WV-142",
        "title":  "Tarjetas stranger things",
        "category":  "juguetes",
        "price":  10,
        "stock":  45,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Sobres sorpresa de stranger things.",
        "specs":  [
                      {
                          "value":  "WV-142",
                          "label":  "Código"
                      },
                      {
                          "value":  "45 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-143",
        "sku":  "WV-143",
        "title":  "Teléfono de agua 2",
        "category":  "juguetes",
        "price":  15,
        "stock":  18,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Juguete divertido (Teléfono de agua 2), excelente opción para regalar o coleccionar.",
        "specs":  [
                      {
                          "value":  "WV-143",
                          "label":  "Código"
                      },
                      {
                          "value":  "18 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-144",
        "sku":  "6928287011042",
        "title":  "Tesla WJ-179",
        "category":  "juguetes",
        "price":  67,
        "stock":  7,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Camioneta tesla de atracion.",
        "specs":  [
                      {
                          "value":  "6928287011042",
                          "label":  "Código"
                      },
                      {
                          "value":  "7 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-145",
        "sku":  "WV-145",
        "title":  "Titere 20-19 6 piezas",
        "category":  "juguetes",
        "price":  70,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Títeres.",
        "specs":  [
                      {
                          "value":  "WV-145",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-146",
        "sku":  "6912681999853",
        "title":  "Trompo luz",
        "category":  "juguetes",
        "price":  59,
        "stock":  2,
        "badge":  "Últimas pzas",
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Trompo con luz.",
        "specs":  [
                      {
                          "value":  "6912681999853",
                          "label":  "Código"
                      },
                      {
                          "value":  "2 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    },
    {
        "id":  "prod-147",
        "sku":  "WV-147",
        "title":  "Yoyó",
        "category":  "juguetes",
        "price":  17,
        "stock":  6,
        "badge":  null,
        "image":  "assets/images/juguete-camara.jpg",
        "colors":  [
                       {
                           "name":  "Surtido",
                           "hex":  "#E04B66"
                       },
                       {
                           "name":  "Pastel",
                           "hex":  "#F4C542"
                       }
                   ],
        "description":  "Yoyó  giratorio.",
        "specs":  [
                      {
                          "value":  "WV-147",
                          "label":  "Código"
                      },
                      {
                          "value":  "6 pzas en existencia",
                          "label":  "Disponibilidad"
                      }
                  ]
    }
];
