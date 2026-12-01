db.incidentes.insertMany([
  // 1. Producción - Planta Ate - 2025
  {
    id_incidente: NumberInt(1),
    fecha_hora: new Date("2025-06-25T10:40:00Z"),
    categoria: "Cuasi Accidente",
    descripcion: "Proyección de escoria incandescente durante el desbaste con amoladora angular en cabina de soldadura N° 2; impactó en la careta facial del operario sin generar lesión.",
    id_registrador: NumberInt(1),
    ubicacion: {
      id_area: NumberInt(1),
      area: "Producción",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(1),
        id_responsable: NumberInt(5),
        descripcion: "Implementación de checklist obligatorio de pre-uso de amoladoras verificando ajuste de guarda y estado del disco antes de cada turno.",
        fecha_implementacion: new Date("2025-07-02T08:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(2),
        id_responsable: NumberInt(1),
        descripcion: "Reinducción práctica en posicionamiento seguro y uso combinado de lentes de seguridad y careta facial para personal de soldeo.",
        fecha_implementacion: new Date("2025-07-05T15:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 2. Logística y Almacén - Almacén Callao - 2025
  {
    id_incidente: NumberInt(2),
    fecha_hora: new Date("2025-07-29T16:15:00Z"),
    categoria: "Incidente Peligroso",
    descripcion: "Frenado brusco de montacargas eléctrico N° 01 en pasillo B para evitar atropello de auxiliar que salió sin visibilidad desde detrás de un rack.",
    id_registrador: NumberInt(2),
    ubicacion: {
      id_area: NumberInt(2),
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(3),
        id_responsable: NumberInt(6),
        descripcion: "Instalación de espejos convexos en intersecciones ciegas y repintado de senderos peatonales con segregación física en pasillo B.",
        fecha_implementacion: new Date("2025-08-10T12:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(4),
        id_responsable: NumberInt(6),
        descripcion: "Instalación de luces azules de proyección al piso y limitación electrónica de velocidad a 8 km/h en toda la flota de montacargas.",
        fecha_implementacion: new Date("2025-08-18T17:00:00Z"),
        evaluacion_efectividad: "Parcial"
      }
    ]
  },

  // 3. Mantenimiento - Planta Ate - 2025
  {
    id_incidente: NumberInt(3),
    fecha_hora: new Date("2025-09-03T11:20:00Z"),
    categoria: "Incidente Peligroso",
    descripcion: "Arco eléctrico menor en tablero TG-02 al manipular un interruptor termomagnético sin rotulado correcto durante búsqueda de falla.",
    id_registrador: NumberInt(1),
    ubicacion: {
      id_area: NumberInt(3),
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(5),
        id_responsable: NumberInt(7),
        descripcion: "Actualización del diagrama unifilar, rotulado normado de circuitos y colocación de acrílico protector en barras del tablero TG-02.",
        fecha_implementacion: new Date("2025-09-12T16:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(6),
        id_responsable: NumberInt(1),
        descripcion: "Dotación de guantes dieléctricos clase 0 y careta contra arco eléctrico con auditoría mensual de vigencia de ensayos dieléctricos.",
        fecha_implementacion: new Date("2025-09-15T09:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 4. Logística y Almacén - Almacén Callao - 2025
  {
    id_incidente: NumberInt(4),
    fecha_hora: new Date("2025-09-24T13:50:00Z"),
    categoria: "Accidente Leve",
    descripcion: "Auxiliar de despacho sufrió lumbalgia aguda al levantar manualmente una caja de repuestos de 29 kg en zona de armado de pedidos sin esperar la transpaleta.",
    id_registrador: NumberInt(2),
    ubicacion: {
      id_area: NumberInt(2),
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(7),
        id_responsable: NumberInt(6),
        descripcion: "Adquisición de dos transpaletas hidráulicas adicionales y etiquetado obligatorio de peso en bultos mayores a 20 kg.",
        fecha_implementacion: new Date("2025-10-08T10:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(8),
        id_responsable: NumberInt(2),
        descripcion: "Talleres trimestrales de ergonomía y pausas activas dirigidas al inicio de cada turno de despacho.",
        fecha_implementacion: new Date("2025-10-12T08:00:00Z"),
        evaluacion_efectividad: "Parcial"
      }
    ]
  },

  // 5. Calidad y Laboratorio - Planta Arequipa - 2025
  {
    id_incidente: NumberInt(5),
    fecha_hora: new Date("2025-10-21T15:10:00Z"),
    categoria: "Accidente Leve",
    descripcion: "Corte superficial en dedo índice derecho de analista al enjuagar un matraz Erlenmeyer con borde astillado que no había sido descartado.",
    id_registrador: NumberInt(3),
    ubicacion: {
      id_area: NumberInt(4),
      area: "Calidad y Laboratorio",
      sede: "Planta Arequipa"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(9),
        id_responsable: NumberInt(8),
        descripcion: "Implementación de caja rígida exclusiva para descarte inmediato de material de vidrio dañado e inspección semanal de cristalería.",
        fecha_implementacion: new Date("2025-10-28T11:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 6. Producción - Planta Ate - 2025
  {
    id_incidente: NumberInt(6),
    fecha_hora: new Date("2025-11-28T17:30:00Z"),
    categoria: "Condición Subestándar",
    descripcion: "Falla de extracción natural en nave de soldadura generó concentración de humos metálicos provocando irritación ocular leve en dos operarios.",
    id_registrador: NumberInt(5),
    ubicacion: {
      id_area: NumberInt(1),
      area: "Producción",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(10),
        id_responsable: NumberInt(5),
        descripcion: "Instalación de brazos articulados de extracción localizada en cabinas 1, 2 y 3 con mantenimiento preventivo trimestral de filtros.",
        fecha_implementacion: new Date("2026-01-20T16:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(11),
        id_responsable: NumberInt(1),
        descripcion: "Dotación de respiradores elastoméricos media cara con filtros P100 para humos metálicos con pruebas de ajuste cuantitativas.",
        fecha_implementacion: new Date("2025-12-05T09:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 7. Producción - Planta Arequipa - 2026
  {
    id_incidente: NumberInt(7),
    fecha_hora: new Date("2026-01-19T09:45:00Z"),
    categoria: "Cuasi Accidente",
    descripcion: "Desprendimiento de viruta metálica larga al intentar retirarla con la mano enguantada en Torno CNC-01 con el husillo en desaceleración.",
    id_registrador: NumberInt(3),
    ubicacion: {
      id_area: NumberInt(1),
      area: "Producción",
      sede: "Planta Arequipa"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(12),
        id_responsable: NumberInt(5),
        descripcion: "Provisión de ganchos metálicos con guarda y cepillos de mango largo en cada estación CNC prohibiendo el retiro manual de viruta.",
        fecha_implementacion: new Date("2026-01-26T10:00:00Z"),
        evaluacion_efectividad: "No efectiva"
      },
      {
        id_medida: NumberInt(13),
        id_responsable: NumberInt(3),
        descripcion: "Colocación de señalética de advertencia en puertas de tornos y supervisión diaria de uso de herramientas de limpieza.",
        fecha_implementacion: new Date("2026-02-02T08:30:00Z"),
        evaluacion_efectividad: "Parcial"
      }
    ]
  },

  // 8. Mantenimiento - Planta Ate - 2026
  {
    id_incidente: NumberInt(8),
    fecha_hora: new Date("2026-02-14T14:05:00Z"),
    categoria: "Accidente Incapacitante",
    descripcion: "Técnico sufrió esguince de tobillo izquierdo (descanso médico de 7 días) al descender apresuradamente desde el tercer peldaño de una escalera tipo tijera sin mantener los tres puntos de apoyo.",
    id_registrador: NumberInt(1),
    ubicacion: {
      id_area: NumberInt(3),
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(14),
        id_responsable: NumberInt(7),
        descripcion: "Reemplazo de escaleras tipo tijera por plataformas rodantes con barandas perimetrales para trabajos repetitivos sobre 1.8 metros.",
        fecha_implementacion: new Date("2026-03-04T15:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(15),
        id_responsable: NumberInt(1),
        descripcion: "Actualización del procedimiento PETAR de trabajos en altura exigiendo doble verificación del supervisor antes de iniciar la tarea.",
        fecha_implementacion: new Date("2026-02-23T09:00:00Z"),
        evaluacion_efectividad: "Parcial"
      }
    ]
  },

  // 9. Logística y Almacén - Almacén Callao - 2026
  {
    id_incidente: NumberInt(9),
    fecha_hora: new Date("2026-03-10T10:25:00Z"),
    categoria: "Cuasi Accidente",
    descripcion: "Salpicadura leve de electrolito durante el rellenado de agua destilada en estación de carga de baterías; impactó en el mandil impermeable sin contacto con piel ni ojos.",
    id_registrador: NumberInt(2),
    ubicacion: {
      id_area: NumberInt(2),
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(16),
        id_responsable: NumberInt(6),
        descripcion: "Demarcación rígida de zona libre frente a ducha lavaojos con baranda desmontable para impedir obstrucciones por parihuelas.",
        fecha_implementacion: new Date("2026-03-20T11:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(17),
        id_responsable: NumberInt(6),
        descripcion: "Implementación de sistema de llenado centralizado de punto único para baterías de tracción reduciendo exposición manual.",
        fecha_implementacion: new Date("2026-04-15T16:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 10. Mantenimiento - Planta Ate - 2026
  {
    id_incidente: NumberInt(10),
    fecha_hora: new Date("2026-04-02T11:50:00Z"),
    categoria: "Incidente Peligroso",
    descripcion: "Desplazamiento inesperado de cilindro neumático en prensa N° 3 durante limpieza de válvula por energía residual no purgada ni bloqueada con LOTO.",
    id_registrador: NumberInt(7),
    ubicacion: {
      id_area: NumberInt(3),
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(18),
        id_responsable: NumberInt(7),
        descripcion: "Entrega de kits individuales de bloqueo y etiquetado (LOTO) con pinzas múltiples y válvulas de purga bloqueables en todas las prensas.",
        fecha_implementacion: new Date("2026-04-12T10:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(19),
        id_responsable: NumberInt(1),
        descripcion: "Establecimiento de tolerancia cero y auditorías quincenales de aplicación de los 6 pasos de bloqueo y prueba de energía cero.",
        fecha_implementacion: new Date("2026-04-16T08:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 11. Distribución - Base Trujillo - 2026
  {
    id_incidente: NumberInt(11),
    fecha_hora: new Date("2026-05-06T04:30:00Z"),
    categoria: "Incidente Peligroso",
    descripcion: "Despiste parcial hacia la berma del tractocamión placa T4B-892 en tramo Panamericana Norte km 512 por episodio de microsueño del conductor sin daños a terceros.",
    id_registrador: NumberInt(4),
    ubicacion: {
      id_area: NumberInt(5),
      area: "Distribución",
      sede: "Base Trujillo"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(20),
        id_responsable: NumberInt(9),
        descripcion: "Reconexión con precinto de seguridad de sensores antifatiga en toda la flota y alerta en tiempo real a central de monitoreo GPS.",
        fecha_implementacion: new Date("2026-05-14T14:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(21),
        id_responsable: NumberInt(9),
        descripcion: "Rediseño de hojas de ruta incorporando paradas obligatorias de descanso de 20 minutos cada 4 horas de conducción nocturna.",
        fecha_implementacion: new Date("2026-05-22T09:00:00Z"),
        evaluacion_efectividad: "No efectiva"
      }
    ]
  },

  // 12. Calidad y Laboratorio - Planta Arequipa - 2026
  {
    id_incidente: NumberInt(12),
    fecha_hora: new Date("2026-06-15T16:40:00Z"),
    categoria: "Cuasi Accidente",
    descripcion: "Derrame de 250 ml de solvente orgánico al romperse un frasco durante el trasvase con la guillotina de la campana extractora N° 1 por encima de la altura segura.",
    id_registrador: NumberInt(8),
    ubicacion: {
      id_area: NumberInt(4),
      area: "Calidad y Laboratorio",
      sede: "Planta Arequipa"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(22),
        id_responsable: NumberInt(8),
        descripcion: "Calibración de sensor de velocidad facial de campana N° 1 con bloqueo de silenciamiento de alarma y tope mecánico de guillotina.",
        fecha_implementacion: new Date("2026-06-24T13:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      },
      {
        id_medida: NumberInt(23),
        id_responsable: NumberInt(3),
        descripcion: "Simulacro de contención de derrames químicos y reposición de paños absorbentes específicos para solventes en mesa de ensayo.",
        fecha_implementacion: new Date("2026-07-02T15:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 13. Administración y Finanzas - Sede San Isidro - 2026
  {
    id_incidente: NumberInt(13),
    fecha_hora: new Date("2026-07-07T11:15:00Z"),
    categoria: "Condición Subestándar",
    descripcion: "Recalentamiento y emisión de olor a plástico quemado en supresor de picos sobrecargado bajo escritorio del área contable al conectar un calefactor portátil.",
    id_registrador: NumberInt(10),
    ubicacion: {
      id_area: NumberInt(7),
      area: "Administración y Finanzas",
      sede: "Sede San Isidro"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(24),
        id_responsable: NumberInt(10),
        descripcion: "Retiro definitivo de extensiones triples y calefactores portátiles en todo el piso 4, habilitando tomacorrientes empotrados certificados.",
        fecha_implementacion: new Date("2026-07-14T18:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 14. Seguridad y Salud en el Trabajo - Planta Ate - 2026
  {
    id_incidente: NumberInt(14),
    fecha_hora: new Date("2026-08-12T09:10:00Z"),
    categoria: "Acto Subestándar",
    descripcion: "Integrante de brigada de emergencias cruzó zona de tránsito de montacargas en patio de maniobras sin chaleco reflectivo durante verificación rutinaria de extintores.",
    id_registrador: NumberInt(4),
    ubicacion: {
      id_area: NumberInt(6),
      area: "Seguridad y Salud en el Trabajo",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(25),
        id_responsable: NumberInt(1),
        descripcion: "Refuerzo del protocolo de liderazgo visible exigiendo EPP completo al equipo SST y brigadistas desde el ingreso a zonas operativas.",
        fecha_implementacion: new Date("2026-08-19T08:30:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 15. Logística y Almacén - Almacén Callao - 2026
  {
    id_incidente: NumberInt(15),
    fecha_hora: new Date("2026-09-04T15:30:00Z"),
    categoria: "Accidente Leve",
    descripcion: "Corte menor en palma izquierda de auxiliar de recepción al abrir cajas de cartón utilizando una cuchilla convencional retráctil en lugar del cúter oculto de seguridad.",
    id_registrador: NumberInt(2),
    ubicacion: {
      id_area: NumberInt(2),
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(26),
        id_responsable: NumberInt(6),
        descripcion: "Decomiso total de cuchillas convencionales y reposición de stock de cúters de seguridad con hoja oculta y guantes anticorte nivel A3.",
        fecha_implementacion: new Date("2026-09-11T10:00:00Z"),
        evaluacion_efectividad: "Efectiva"
      }
    ]
  },

  // 16. Mantenimiento - Planta Ate - 2026
  {
    id_incidente: NumberInt(16),
    fecha_hora: new Date("2026-10-08T13:20:00Z"),
    categoria: "Cuasi Accidente",
    descripcion: "Resbalón sin caída de técnico mecánico cerca del depósito de lubricantes debido a fuga de aceite hidráulico rebalsada desde bandeja antiderrame saturada.",
    id_registrador: NumberInt(1),
    ubicacion: {
      id_area: NumberInt(3),
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(27),
        id_responsable: NumberInt(7),
        descripcion: "Programación de vaciado semanal de bandejas antiderrame y ubicación permanente de estación de kit antiderrames junto al taller.",
        fecha_implementacion: new Date("2026-10-16T12:00:00Z"),
        evaluacion_efectividad: "Parcial"
      }
    ]
  },

  // 17. Producción - Planta Arequipa - 2026 (Evaluación pendiente)
  {
    id_incidente: NumberInt(17),
    fecha_hora: new Date("2026-11-12T10:05:00Z"),
    categoria: "Condición Subestándar",
    descripcion: "Incremento visible de neblina de aceite refrigerante en celda CNC-01 por saturación del filtro coalescente generando malestar respiratorio leve en el operador.",
    id_registrador: NumberInt(3),
    ubicacion: {
      id_area: NumberInt(1),
      area: "Producción",
      sede: "Planta Arequipa"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(28),
        id_responsable: NumberInt(5),
        descripcion: "Cambio integral de filtros coalescentes e instalación de manómetro diferencial para alertar saturación antes del límite crítico.",
        fecha_implementacion: new Date("2026-11-22T14:00:00Z"),
        evaluacion_efectividad: "Pendiente de evaluar"
      },
      {
        id_medida: NumberInt(29),
        id_responsable: NumberInt(3),
        descripcion: "Monitoreo ocupacional de neblinas de aceite en línea CNC programado para validar reducción por debajo del límite permisible.",
        fecha_implementacion: new Date("2026-11-28T09:00:00Z"),
        evaluacion_efectividad: "Pendiente de evaluar"
      }
    ]
  },

  // 18. Distribución - Base Trujillo - 2026 (Reciente, en investigación inicial)
  {
    id_incidente: NumberInt(18),
    fecha_hora: new Date("2026-11-27T07:50:00Z"),
    categoria: "Cuasi Accidente",
    descripcion: "Deslizamiento de escalera portátil apoyada sobre la plataforma del camión placa T5K-418 durante verificación de amarre de carga en patio de despacho.",
    id_registrador: NumberInt(4),
    ubicacion: {
      id_area: NumberInt(5),
      area: "Distribución",
      sede: "Base Trujillo"
    },
    medidas_preventivas: [
      {
        id_medida: NumberInt(30),
        id_responsable: NumberInt(9),
        descripcion: "Retiro inmediato de escalera sin zapatas antideslizantes y adquisición de escalera con ganchos de sujeción al chasis de plataforma.",
        fecha_implementacion: new Date("2026-11-29T16:00:00Z"),
        evaluacion_efectividad: "Pendiente de evaluar"
      }
    ]
  }
]);