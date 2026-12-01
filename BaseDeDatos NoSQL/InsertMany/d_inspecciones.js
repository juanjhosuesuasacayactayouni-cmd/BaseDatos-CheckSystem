db.inspecciones.insertMany([
  // 1. Inspección Periódica - Producción (Ate) - 2025
  {
    id_inspeccion: NumberInt(1),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2025-06-12T08:00:00Z"),
    fecha_inspeccion: new Date("2025-06-12T09:15:00Z"),
    id_area: NumberInt(1),
    area_nombre: "Producción",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: "Se recomienda evaluar extracción localizada en cabinas de soldadura para la próxima revisión IPERC.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(1),
        id_peligro_riesgo: NumberInt(1),
        descripcion: "Acumulación visible de humos metálicos en zona de soldeo N° 2 por ventilación natural insuficiente.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(2),
        id_peligro_riesgo: NumberInt(3),
        descripcion: "Amoladora angular N° 4 operando sin guarda de seguridad ajustada durante desbaste de cordón.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 2. Inspección Inopinada - Logística y Almacén (Callao) - 2025
  {
    id_inspeccion: NumberInt(2),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2025-07-18T14:30:00Z"),
    id_area: NumberInt(2),
    area_nombre: "Logística y Almacén",
    id_inspector: NumberInt(2),
    inspector_nombre: "Valeria Paredes Quispe",
    observaciones: "Inspección ejecutada en turno tarde durante hora punta de despacho.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(3),
        id_peligro_riesgo: NumberInt(8),
        descripcion: "Cruce simultáneo de montacargas y personal auxiliar en pasillo B sin señalización visual ni segregación física.",
        nivel_riesgo_momentaneo: "Muy Alto"
      },
      {
        id_hallazgo: NumberInt(4),
        id_peligro_riesgo: NumberInt(9),
        descripcion: "Pallet ubicado en cuarto nivel de rack C-03 con envoltura de film rasgada e inclinación lateral.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 3. Inspección Periódica - Mantenimiento (Ate) - 2025
  {
    id_inspeccion: NumberInt(3),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2025-08-22T08:30:00Z"),
    fecha_inspeccion: new Date("2025-08-22T08:45:00Z"),
    id_area: NumberInt(3),
    area_nombre: "Mantenimiento",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: null,
    hallazgos: [
      {
        id_hallazgo: NumberInt(5),
        id_peligro_riesgo: NumberInt(14),
        descripcion: "Tablero eléctrico general TG-02 sin diagrama unifilar actualizado ni rotulado de circuitos derivados.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(6),
        id_peligro_riesgo: NumberInt(15),
        descripcion: "Técnico realizando cambio de luminaria a 3.2 m de altura sobre escalera tipo tijera sin línea de vida.",
        nivel_riesgo_momentaneo: "Muy Alto"
      }
    ]
  },

  // 4. Inspección Inopinada - Logística y Almacén (Callao) - 2025
  {
    id_inspeccion: NumberInt(4),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2025-09-14T10:10:00Z"),
    id_area: NumberInt(2),
    area_nombre: "Logística y Almacén",
    id_inspector: NumberInt(2),
    inspector_nombre: "Valeria Paredes Quispe",
    observaciones: "Se evidenció sobrecarga manual en zona de armado de pedidos.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(7),
        id_peligro_riesgo: NumberInt(20),
        descripcion: "Dos auxiliares levantando manualmente cajas de repuestos de 28 kg sin ayuda mecánica ni transpaleta disponible.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(8),
        id_peligro_riesgo: NumberInt(22),
        descripcion: "Restos de film stretch y zunchos plásticos sueltos en pasadizo de recepción generando riesgo de tropiezo.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 5. Inspección Periódica - Calidad y Laboratorio (Arequipa) - 2025
  {
    id_inspeccion: NumberInt(5),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2025-10-09T09:00:00Z"),
    fecha_inspeccion: new Date("2025-10-09T09:20:00Z"),
    id_area: NumberInt(4),
    area_nombre: "Calidad y Laboratorio",
    id_inspector: NumberInt(3),
    inspector_nombre: "Jorge Luis Huamán Soto",
    observaciones: "Verificar inventario completo de hojas de seguridad (MSDS) tras cambio de lote de reactivos.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(9),
        id_peligro_riesgo: NumberInt(26),
        descripcion: "Frascos de ácido sulfúrico y solvente orgánico almacenados fuera de bandeja de contención y sin ficha MSDS visible.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(10),
        id_peligro_riesgo: NumberInt(27),
        descripcion: "Dos matraces Erlenmeyer con borde astillado en mesa de ensayo pendientes de descarte.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 6. Inspección Inopinada - Producción (Ate) - 2025
  {
    id_inspeccion: NumberInt(6),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2025-11-20T15:00:00Z"),
    id_area: NumberInt(1),
    area_nombre: "Producción",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: null,
    hallazgos: [
      {
        id_hallazgo: NumberInt(11),
        id_peligro_riesgo: NumberInt(2),
        descripcion: "Biombo ignífugo desplazado en puesto de soldadura N° 1 exponiendo a ayudantes cercanos a radiación UV del arco.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 7. Inspección Periódica - Producción (Ate) - 2026 (Validando controles v2)
  {
    id_inspeccion: NumberInt(7),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-02-11T08:30:00Z"),
    fecha_inspeccion: new Date("2026-02-11T08:40:00Z"),
    id_area: NumberInt(1),
    area_nombre: "Producción",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: "Extractores localizados operativos; se detectaron observaciones puntuales de mantenimiento y permiso.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(12),
        id_peligro_riesgo: NumberInt(4),
        descripcion: "Brazo articulado del extractor localizado en cabina 3 con manguera flexible fisurada perdiendo succión.",
        nivel_riesgo_momentaneo: "Medio"
      },
      {
        id_hallazgo: NumberInt(13),
        id_peligro_riesgo: NumberInt(6),
        descripcion: "Trabajo de esmerilado iniciado en nave auxiliar sin firma de autorización en el permiso de trabajo en caliente.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 8. Inspección Periódica - Producción (Arequipa) - 2026
  {
    id_inspeccion: NumberInt(8),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-02-26T09:00:00Z"),
    fecha_inspeccion: new Date("2026-02-26T09:10:00Z"),
    id_area: NumberInt(1),
    area_nombre: "Producción",
    id_inspector: NumberInt(3),
    inspector_nombre: "Jorge Luis Huamán Soto",
    observaciones: "Verificación de línea de mecanizado CNC.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(14),
        id_peligro_riesgo: NumberInt(32),
        descripcion: "Sensor de enclavamiento de puerta corrediza en Torno CNC-02 con retardo de activación al abrir.",
        nivel_riesgo_momentaneo: "Muy Alto"
      },
      {
        id_hallazgo: NumberInt(15),
        id_peligro_riesgo: NumberInt(34),
        descripcion: "Operador de torno utilizando tapones auditivos deteriorados sin reemplazo en estación de trabajo.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 9. Inspección Inopinada - Logística y Almacén (Callao) - 2026 (Validando controles v2)
  {
    id_inspeccion: NumberInt(9),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-03-15T11:20:00Z"),
    id_area: NumberInt(2),
    area_nombre: "Logística y Almacén",
    id_inspector: NumberInt(2),
    inspector_nombre: "Valeria Paredes Quispe",
    observaciones: null,
    hallazgos: [
      {
        id_hallazgo: NumberInt(16),
        id_peligro_riesgo: NumberInt(11),
        descripcion: "Montacargas eléctrico N° 02 operando con luz azul trasera de proyección al piso inoperativa.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(17),
        id_peligro_riesgo: NumberInt(13),
        descripcion: "Ducha lavaojos de la estación de carga de baterías obstruida parcialmente por parihuelas vacías.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 10. Inspección Periódica - Mantenimiento (Ate) - 2026
  {
    id_inspeccion: NumberInt(10),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-03-28T08:00:00Z"),
    fecha_inspeccion: new Date("2026-03-28T08:15:00Z"),
    id_area: NumberInt(3),
    area_nombre: "Mantenimiento",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: "Revisión de taller mecánico y maniobras de izaje.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(18),
        id_peligro_riesgo: NumberInt(35),
        descripcion: "Intervención en válvula neumática de prensa sin colocación de candado personal de bloqueo LOTO.",
        nivel_riesgo_momentaneo: "Muy Alto"
      },
      {
        id_hallazgo: NumberInt(19),
        id_peligro_riesgo: NumberInt(37),
        descripcion: "Eslinga sintética de 2 toneladas en puente grúa presenta deshilachado en borde sin etiqueta de inspección mensual.",
        nivel_riesgo_momentaneo: "Muy Alto"
      }
    ]
  },

  // 11. Inspección Inopinada - Mantenimiento (Ate) - 2026 (Validando controles v2)
  {
    id_inspeccion: NumberInt(11),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-04-14T15:40:00Z"),
    id_area: NumberInt(3),
    area_nombre: "Mantenimiento",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: "Supervisión no programada durante mantenimiento en subestación.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(20),
        id_peligro_riesgo: NumberInt(17),
        descripcion: "Tapete dieléctrico frente a celda de media tensión desplazado y sucio con polvo metálico.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(21),
        id_peligro_riesgo: NumberInt(18),
        descripcion: "Permiso escrito de trabajo de alto riesgo (PETAR) para trabajo en altura incompleto en firma de verificación de arnés.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 12. Inspección Periódica - Distribución (Trujillo) - 2026
  {
    id_inspeccion: NumberInt(12),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-04-29T07:30:00Z"),
    fecha_inspeccion: new Date("2026-04-29T07:45:00Z"),
    id_area: NumberInt(5),
    area_nombre: "Distribución",
    id_inspector: NumberInt(4),
    inspector_nombre: "Diana Carolina Torres Vega",
    observaciones: "Inspección de flota pesada antes de salida a ruta norte.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(22),
        id_peligro_riesgo: NumberInt(38),
        descripcion: "Sensor antifatiga en cabina del tractocamión placa T4B-892 desconectado de la alimentación auxiliar.",
        nivel_riesgo_momentaneo: "Muy Alto"
      },
      {
        id_hallazgo: NumberInt(23),
        id_peligro_riesgo: NumberInt(39),
        descripcion: "Escalera portátil de acceso a plataforma sin zapatas antideslizantes en uno de sus largueros.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 13. Inspección Periódica - Logística y Almacén (Callao) - 2026
  {
    id_inspeccion: NumberInt(13),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-05-19T09:00:00Z"),
    fecha_inspeccion: new Date("2026-05-19T09:05:00Z"),
    id_area: NumberInt(2),
    area_nombre: "Logística y Almacén",
    id_inspector: NumberInt(2),
    inspector_nombre: "Valeria Paredes Quispe",
    observaciones: null,
    hallazgos: [
      {
        id_hallazgo: NumberInt(24),
        id_peligro_riesgo: NumberInt(23),
        descripcion: "Rodillo final de faja transportadora de despacho con acumulación de etiquetas obstruyendo giro libre.",
        nivel_riesgo_momentaneo: "Bajo"
      },
      {
        id_hallazgo: NumberInt(25),
        id_peligro_riesgo: NumberInt(25),
        descripcion: "Camión estacionado en muelle 3 sin calzas de bloqueo colocadas en ruedas posteriores durante descarga.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 14. Inspección Inopinada - Calidad y Laboratorio (Arequipa) - 2026
  {
    id_inspeccion: NumberInt(14),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-06-08T14:15:00Z"),
    id_area: NumberInt(4),
    area_nombre: "Calidad y Laboratorio",
    id_inspector: NumberInt(3),
    inspector_nombre: "Jorge Luis Huamán Soto",
    observaciones: "Control de protocolos químicos y biológicos en turno tarde.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(26),
        id_peligro_riesgo: NumberInt(29),
        descripcion: "Sensor de flujo de campana extractora N° 1 con alarma sonora silenciada y guillotina abierta por encima del nivel seguro.",
        nivel_riesgo_momentaneo: "Alto"
      },
      {
        id_hallazgo: NumberInt(27),
        id_peligro_riesgo: NumberInt(30),
        descripcion: "Contenedor rojo de residuos biocontaminados al 95% de su capacidad sin retiro programado al almacén temporal.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 15. Inspección Periódica - Administración y Finanzas (San Isidro) - 2026
  {
    id_inspeccion: NumberInt(15),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-06-24T10:00:00Z"),
    fecha_inspeccion: new Date("2026-06-24T10:00:00Z"),
    id_area: NumberInt(7),
    area_nombre: "Administración y Finanzas",
    id_inspector: NumberInt(4),
    inspector_nombre: "Diana Carolina Torres Vega",
    observaciones: "Revisión ergonómica y eléctrica en piso 4 de sede corporativa.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(28),
        id_peligro_riesgo: NumberInt(44),
        descripcion: "Tres estaciones de contabilidad sin reposapiés y con pistón neumático de silla averiado.",
        nivel_riesgo_momentaneo: "Medio"
      },
      {
        id_hallazgo: NumberInt(29),
        id_peligro_riesgo: NumberInt(46),
        descripcion: "Uso de extensión eléctrica tipo triple conectando impresora láser y calefactor portátil bajo escritorio.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 16. Inspección Inopinada - Seguridad y Salud en el Trabajo (Ate) - 2026
  {
    id_inspeccion: NumberInt(16),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-07-16T11:00:00Z"),
    id_area: NumberInt(6),
    area_nombre: "Seguridad y Salud en el Trabajo",
    id_inspector: NumberInt(4),
    inspector_nombre: "Diana Carolina Torres Vega",
    observaciones: "Auditoría cruzada corporativa al equipo de campo de Planta Ate.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(30),
        id_peligro_riesgo: NumberInt(41),
        descripcion: "Personal brigadista ingresando a nave de prensas sin chaleco reflectivo de alta visibilidad.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 17. Inspección Periódica - Producción (Ate) - 2026 (Sin hallazgos - 100% conforme)
  {
    id_inspeccion: NumberInt(17),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-08-05T08:30:00Z"),
    fecha_inspeccion: new Date("2026-08-05T08:30:00Z"),
    id_area: NumberInt(1),
    area_nombre: "Producción",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: "Área cumple al 100% con los controles de extracción, guardas, permisos en caliente y orden 5S.",
    hallazgos: []
  },

  // 18. Inspección Inopinada - Logística y Almacén (Callao) - 2026
  {
    id_inspeccion: NumberInt(18),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-08-21T16:10:00Z"),
    id_area: NumberInt(2),
    area_nombre: "Logística y Almacén",
    id_inspector: NumberInt(2),
    inspector_nombre: "Valeria Paredes Quispe",
    observaciones: null,
    hallazgos: [
      {
        id_hallazgo: NumberInt(31),
        id_peligro_riesgo: NumberInt(12),
        descripcion: "Protector metálico de columna en cabecera de rack A-01 con pernos de anclaje flojos tras roce leve.",
        nivel_riesgo_momentaneo: "Medio"
      },
      {
        id_hallazgo: NumberInt(32),
        id_peligro_riesgo: NumberInt(24),
        descripcion: "Auxiliar utilizando cuchilla convencional no autorizada en lugar de cúter oculto de seguridad.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 19. Inspección Periódica - Mantenimiento (Ate) - 2026
  {
    id_inspeccion: NumberInt(19),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-09-10T09:00:00Z"),
    fecha_inspeccion: new Date("2026-09-10T09:15:00Z"),
    id_area: NumberInt(3),
    area_nombre: "Mantenimiento",
    id_inspector: NumberInt(1),
    inspector_nombre: "Carlos Mendoza Ríos",
    observaciones: "Control de almacenamiento de lubricantes y control de derrames.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(33),
        id_peligro_riesgo: NumberInt(36),
        descripcion: "Bandeja antiderrame bajo cilindro de aceite hidráulico al 80% de capacidad y sin kit de paños absorbentes cercano.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  },

  // 20. Inspección Inopinada - Distribución (Trujillo) - 2026
  {
    id_inspeccion: NumberInt(20),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-09-25T18:20:00Z"),
    id_area: NumberInt(5),
    area_nombre: "Distribución",
    id_inspector: NumberInt(4),
    inspector_nombre: "Diana Carolina Torres Vega",
    observaciones: "Verificación de despacho nocturno y control de jornadas de conducción.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(34),
        id_peligro_riesgo: NumberInt(40),
        descripcion: "Hoja de ruta asignada a unidad interprovincial sin contemplar ventana de parada segura obligatoria en tramo norte.",
        nivel_riesgo_momentaneo: "Alto"
      }
    ]
  },

  // 21. Inspección Periódica - Administración y Finanzas (San Isidro) - 2026
  {
    id_inspeccion: NumberInt(21),
    tipo_inspeccion: "Periodica",
    fecha_programada: new Date("2026-10-14T10:30:00Z"),
    fecha_inspeccion: new Date("2026-10-14T10:30:00Z"),
    id_area: NumberInt(7),
    area_nombre: "Administración y Finanzas",
    id_inspector: NumberInt(4),
    inspector_nombre: "Diana Carolina Torres Vega",
    observaciones: null,
    hallazgos: [
      {
        id_hallazgo: NumberInt(35),
        id_peligro_riesgo: NumberInt(45),
        descripcion: "Dos luminarias LED parpadeantes sobre área de tesorería generando nivel de iluminación de 190 lux (debajo del mínimo).",
        nivel_riesgo_momentaneo: "Bajo"
      }
    ]
  },

  // 22. Inspección Inopinada - Producción (Arequipa) - 2026
  {
    id_inspeccion: NumberInt(22),
    tipo_inspeccion: "Inopinada",
    fecha_programada: null,
    fecha_inspeccion: new Date("2026-11-05T11:00:00Z"),
    id_area: NumberInt(1),
    area_nombre: "Producción",
    id_inspector: NumberInt(3),
    inspector_nombre: "Jorge Luis Huamán Soto",
    observaciones: "Revisión puntual de limpieza de viruta y control de neblinas en celda CNC.",
    hallazgos: [
      {
        id_hallazgo: NumberInt(36),
        id_peligro_riesgo: NumberInt(33),
        descripcion: "Filtro coalescente del extractor de neblina de refrigerante en Torno CNC-01 saturado y operador retirando viruta sin gancho.",
        nivel_riesgo_momentaneo: "Medio"
      }
    ]
  }
]);