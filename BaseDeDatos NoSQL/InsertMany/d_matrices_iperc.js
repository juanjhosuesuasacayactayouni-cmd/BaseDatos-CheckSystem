db.matrices_iperc.insertMany([
  // 1. Puesto 1 - Versión 1 (Histórica) - Producción (Planta Ate)
  {
    id_matriz: NumberInt(1),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2025-01-15T09:00:00Z"),
    vigente: false,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(1),
      nombre: "Operario de Soldadura",
      area: "Producción",
      sede: "Planta Ate"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(1),
        actividad: "Soldadura de estructuras metálicas con arco eléctrico",
        peligro: "Exposición a humos metálicos y gases de soldadura",
        tipo_peligro: "Químico",
        riesgo_asociado: "Intoxicación respiratoria y enfermedades pulmonares crónicas",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Ventilación natural en taller y uso obligatorio de respirador media cara con filtros para humos metálicos",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(2),
        actividad: "Soldadura de estructuras metálicas con arco eléctrico",
        peligro: "Radiación ultravioleta e infrarroja del arco eléctrico",
        tipo_peligro: "Físico",
        riesgo_asociado: "Quemaduras oculares (fotoqueratitis) y lesiones en la piel",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Uso de careta fotosensible, mandil de cuero, mangas y guantes de carnaza",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(3),
        actividad: "Esmerilado y acabado de uniones soldadas",
        peligro: "Proyección de partículas incandescentes y esquirlas metálicas",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Lesiones oculares severas, cortes y quemaduras de primer o segundo grado",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Uso de guarda protectora en amoladora, careta facial de policarbonato y biombos ignífugos",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 2. Puesto 1 - Versión 2 (Vigente) - Producción (Planta Ate)
  {
    id_matriz: NumberInt(2),
    numero_version: NumberInt(2),
    fecha_elaboracion: new Date("2026-01-20T10:30:00Z"),
    vigente: true,
    motivo_actualizacion: "Revisión anual y mejora de controles de ingeniería por instalación de extractores localizados tras incidentes de 2025",
    puesto_trabajo: {
      id_puesto: NumberInt(1),
      nombre: "Operario de Soldadura",
      area: "Producción",
      sede: "Planta Ate"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(4),
        actividad: "Soldadura de estructuras metálicas con arco eléctrico",
        peligro: "Exposición a humos metálicos y gases de soldadura",
        tipo_peligro: "Químico",
        riesgo_asociado: "Intoxicación respiratoria y enfermedades pulmonares crónicas",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Sistema de extracción localizada con brazos articulados en cabinas, monitoreo ocupacional semestral y respirador elastomérico P100",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(5),
        actividad: "Soldadura de estructuras metálicas con arco eléctrico",
        peligro: "Radiación ultravioleta e infrarroja del arco eléctrico",
        tipo_peligro: "Físico",
        riesgo_asociado: "Quemaduras oculares (fotoqueratitis) y lesiones en la piel",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Cabinas cerradas con biombos ignífugos fijados con topes de piso, careta fotosensible DIN 11 y ropa de cuero completo",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(6),
        actividad: "Esmerilado y acabado de uniones soldadas",
        peligro: "Proyección de partículas incandescentes y contacto con superficies calientes",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Lesiones oculares, cortes profundos y quemaduras",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Checklist pre-uso obligatorio de amoladoras, guarda de seguridad ajustada, lentes más careta facial y permiso de trabajo en caliente",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(7),
        actividad: "Posicionamiento de piezas metálicas pesadas",
        peligro: "Posturas forzadas y sobreesfuerzo en manipulación manual",
        tipo_peligro: "Ergonómico",
        riesgo_asociado: "Lumbalgias, hernias discales y trastornos musculoesqueléticos",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Uso de mesas posicionadoras regulables, tecles de apoyo para piezas mayores a 25 kg y pausas activas",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 3. Puesto 2 - Versión 1 (Histórica) - Logística y Almacén (Almacén Callao)
  {
    id_matriz: NumberInt(3),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2025-02-10T09:00:00Z"),
    vigente: false,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(2),
      nombre: "Operador de Montacargas Eléctrico",
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(8),
        actividad: "Traslado interno de mercadería en pasillos de almacén",
        peligro: "Circulación de montacargas en zonas con tránsito peatonal simultáneo",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Atropello de peatones, golpes y colisiones en intersecciones",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Uso de claxon en esquinas, velocidad máxima controlada por procedimiento y chaleco reflectivo obligatorio",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(9),
        actividad: "Estiba y desestiba de pallets en racks de almacenamiento en altura",
        peligro: "Cargas mal enfardadas o desestabilizadas en niveles superiores de racks",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Caída de pallets desde altura, aplastamiento y daños estructurales",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Verificación visual del film stretch antes de elevar la carga y respeto de capacidad máxima por nivel",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(10),
        actividad: "Recarga y mantenimiento de baterías de tracción eléctrica",
        peligro: "Contacto con electrolito corrosivo y emisión de gases durante la carga",
        tipo_peligro: "Químico",
        riesgo_asociado: "Quemaduras químicas en piel u ojos e irritación respiratoria",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Ventilación en zona de carga, guantes de nitrilo, lentes de seguridad y mandil impermeable",
        nivel_riesgo_residual: "Medio"
      }
    ]
  },

  // 4. Puesto 2 - Versión 2 (Vigente) - Logística y Almacén (Almacén Callao)
  {
    id_matriz: NumberInt(4),
    numero_version: NumberInt(2),
    fecha_elaboracion: new Date("2026-02-05T10:00:00Z"),
    vigente: true,
    motivo_actualizacion: "Actualización post-incidente peligroso en pasillo B incorporando segregación física, limitación a 8 km/h y luces azules de seguridad",
    puesto_trabajo: {
      id_puesto: NumberInt(2),
      nombre: "Operador de Montacargas Eléctrico",
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(11),
        actividad: "Traslado interno de mercadería en pasillos de almacén",
        peligro: "Circulación de montacargas en pasillos e intersecciones ciegas",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Atropello de personal auxiliar y colisión contra estructuras",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Segregación física peatonal, espejos convexos, limitador electrónico de velocidad a 8 km/h y luces azules de proyección al piso",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(12),
        actividad: "Estiba y desestiba de pallets en racks de almacenamiento en altura",
        peligro: "Impacto de uñas o chasis contra columnas de racks y caída de pallets",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Colapso parcial de estanterías y aplastamiento por caída de carga",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Protectores metálicos anclados en cabeceras de racks, inspección mensual de verticalidad y doble enfardado de pallets",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(13),
        actividad: "Recarga y rellenado de baterías de tracción eléctrica",
        peligro: "Salpicadura de ácido sulfúrico (electrolito) y obstrucción de equipos de emergencia",
        tipo_peligro: "Químico",
        riesgo_asociado: "Quemaduras oculares y dérmicas severas por contacto químico",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Ducha lavaojos operativa con zona libre demarcada de 1.5 m, careta facial, mandil antiácido y llenado de punto único",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 5. Puesto 3 - Versión 1 (Histórica) - Mantenimiento (Planta Ate)
  {
    id_matriz: NumberInt(5),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2025-03-05T08:30:00Z"),
    vigente: false,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(3),
      nombre: "Técnico Electricista Industrial",
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(14),
        actividad: "Inspección y diagnóstico de fallas en tableros eléctricos generales",
        peligro: "Contacto con circuitos energizados sin rotulado ni diagrama actualizado",
        tipo_peligro: "Eléctrico",
        riesgo_asociado: "Electrocución, quemaduras por arco eléctrico y cortocircuito",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Uso de multímetro calibrado, calzado dieléctrico y herramientas aisladas hasta 1000 V",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(15),
        actividad: "Cambio de luminarias y mantenimiento de bandejas portacables en altura",
        peligro: "Trabajos sobre 1.8 metros utilizando escaleras portátiles tipo tijera",
        tipo_peligro: "Locativo",
        riesgo_asociado: "Caída a distinto nivel con fracturas, politraumatismos o esguinces",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Inspección visual de escalera dieléctrica, apoyo de segundo técnico y delimitación del área inferior",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(16),
        actividad: "Tendido y empalme de conductores eléctricos en planta",
        peligro: "Manipulación de herramientas cortantes y bordes filosos de bandejas metálicas",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Cortes en manos, laceraciones y golpes",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Uso de guantes de protección mecánica con agarre, pelacables ergonómicos y orden en zona de trabajo",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 6. Puesto 3 - Versión 2 (Vigente) - Mantenimiento (Planta Ate)
  {
    id_matriz: NumberInt(6),
    numero_version: NumberInt(2),
    fecha_elaboracion: new Date("2026-03-06T09:00:00Z"),
    vigente: true,
    motivo_actualizacion: "Actualización tras arco eléctrico en TG-02 (setiembre 2025) y accidente incapacitante en escalera (febrero 2026), reforzando controles dieléctricos y PETAR de altura",
    puesto_trabajo: {
      id_puesto: NumberInt(3),
      nombre: "Técnico Electricista Industrial",
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(17),
        actividad: "Mantenimiento preventivo y maniobras en tableros y celdas de media tensión",
        peligro: "Exposición a arco eléctrico y energía eléctrica de baja y media tensión",
        tipo_peligro: "Eléctrico",
        riesgo_asociado: "Electrocución fatal y quemaduras graves por relámpago de arco",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Diagramas unifilares actualizados, rotulado normado, acrílicos en barras, tapete dieléctrico limpio, guantes clase 0 y careta antiarco",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(18),
        actividad: "Cambio de luminarias y trabajos eléctricos sobre 1.8 metros de altura",
        peligro: "Ejecución de trabajos en altura con riesgo de caída libre",
        tipo_peligro: "Locativo",
        riesgo_asociado: "Caída a distinto nivel con lesiones incapacitantes o fatales",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Restricción de escaleras tipo tijera sobre 1.8 m, uso de plataformas rodantes con barandas, arnés con línea de vida y PETAR con doble verificación",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(19),
        actividad: "Intervención en circuitos derivados y motores eléctricos",
        peligro: "Reenergización accidental durante trabajos de mantenimiento eléctrico",
        tipo_peligro: "Eléctrico",
        riesgo_asociado: "Descarga eléctrica severa y arranque intempestivo de maquinaria",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Aplicación obligatoria de los 6 pasos de bloqueo y etiquetado (LOTO) y prueba de ausencia de tensión",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 7. Puesto 4 - Versión 1 (Histórica) - Logística y Almacén (Almacén Callao)
  {
    id_matriz: NumberInt(7),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2025-04-02T09:00:00Z"),
    vigente: false,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(4),
      nombre: "Auxiliar de Despacho y Almacén",
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(20),
        actividad: "Armado de pedidos y traslado de cajas de repuestos",
        peligro: "Levantamiento y transporte manual de cargas superiores a 25 kg",
        tipo_peligro: "Ergonómico",
        riesgo_asociado: "Lumbalgia aguda, distensiones musculares y lesiones dorsolumbares",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Capacitación en técnicas de levantamiento manual y solicitud de apoyo entre dos personas",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(21),
        actividad: "Recepción, apertura de embalajes y corte de zunchos",
        peligro: "Uso de herramientas manuales cortantes durante desembalaje de cajas",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Cortes y heridas punzocortantes en manos y antebrazos",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Uso de guantes de seguridad y corte alejado del cuerpo",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(22),
        actividad: "Tránsito en zonas de recepción y armado de despachos",
        peligro: "Acumulación de restos de film stretch, zunchos plásticos y embalajes en pasadizos",
        tipo_peligro: "Locativo",
        riesgo_asociado: "Tropiezos, resbalones y caídas al mismo nivel",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Contenedores de residuos en cabeceras de pasillos y limpieza al cierre de turno",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 8. Puesto 4 - Versión 2 (Vigente) - Logística y Almacén (Almacén Callao)
  {
    id_matriz: NumberInt(8),
    numero_version: NumberInt(2),
    fecha_elaboracion: new Date("2026-03-20T09:30:00Z"),
    vigente: true,
    motivo_actualizacion: "Actualización tras accidente leve por lumbalgia (setiembre 2025) e incorporación de controles para fajas de despacho, cúters de seguridad y muelles de descarga",
    puesto_trabajo: {
      id_puesto: NumberInt(4),
      nombre: "Auxiliar de Despacho y Almacén",
      area: "Logística y Almacén",
      sede: "Almacén Callao"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(23),
        actividad: "Clasificación de bultos y manipulación en faja transportadora de despacho",
        peligro: "Rodillos en movimiento, puntos de pellizco y atasco de etiquetas o cargas",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Atrapamiento de dedos o manos, golpes y sobreesfuerzo ergonómico",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Transpaletas hidráulicas dedicadas, límite de 25 kg rotulado, guardas en rodillos y parada de emergencia antes de desatascar",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(24),
        actividad: "Apertura de cajas de cartón y desembalaje en recepción y despacho",
        peligro: "Manipulación de elementos cortantes durante apertura de mercadería",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Cortes en palmas y dedos por uso de hojas expuestas",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Prohibición de cuchillas convencionales, uso obligatorio de cúter de seguridad con hoja oculta y guantes anticorte nivel A3",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(25),
        actividad: "Carga y descarga de camiones en muelles de almacén",
        peligro: "Desplazamiento involuntario de vehículos estacionados en muelle durante la descarga",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Caída desde el muelle, atrapamiento y atropello",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Colocación obligatoria de calzas de bloqueo en ruedas posteriores, entrega de llaves al controlador y verificación de nivelador",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 9. Puesto 5 - Versión 1 (Histórica) - Calidad y Laboratorio (Planta Arequipa)
  {
    id_matriz: NumberInt(9),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2025-05-08T09:00:00Z"),
    vigente: false,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(5),
      nombre: "Analista de Control de Calidad",
      area: "Calidad y Laboratorio",
      sede: "Planta Arequipa"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(26),
        actividad: "Almacenamiento y manipulación de reactivos ácidos y solventes orgánicos",
        peligro: "Derrame o incompatibilidad química de reactivos sin contención secundaria",
        tipo_peligro: "Químico",
        riesgo_asociado: "Quemaduras químicas, intoxicación por vapores e incendio",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Uso de mandil de laboratorio, guantes de nitrilo, lentes herméticos y rotulado de frascos",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(27),
        actividad: "Preparación de muestras y lavado de material de vidrio de laboratorio",
        peligro: "Manipulación de matraces y cristalería fisurada o con bordes astillados",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Cortes superficiales o profundos en manos con posible contaminación química",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Inspección visual previa al lavado y uso de guantes de protección química",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(28),
        actividad: "Análisis microbiológico y disposición de muestras ensayadas",
        peligro: "Contacto con residuos biocontaminados durante el muestreo y descarte",
        tipo_peligro: "Biológico",
        riesgo_asociado: "Infecciones dérmicas o contaminación biológica",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Segregación en bolsas rojas, lavado de manos protocolizado y uso de guantes descartables",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 10. Puesto 5 - Versión 2 (Vigente) - Calidad y Laboratorio (Planta Arequipa)
  {
    id_matriz: NumberInt(10),
    numero_version: NumberInt(2),
    fecha_elaboracion: new Date("2026-04-10T10:00:00Z"),
    vigente: true,
    motivo_actualizacion: "Actualización tras accidente leve con cristalería (octubre 2025) y fortalecimiento de controles en campanas extractoras, MSDS y segregación de residuos",
    puesto_trabajo: {
      id_puesto: NumberInt(5),
      nombre: "Analista de Control de Calidad",
      area: "Calidad y Laboratorio",
      sede: "Planta Arequipa"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(29),
        actividad: "Trasvase y preparación de soluciones con ácidos y solventes orgánicos",
        peligro: "Inhalación de vapores tóxicos y derrame de solventes en campana extractora",
        tipo_peligro: "Químico",
        riesgo_asociado: "Intoxicación aguda, irritación de vías respiratorias y quemaduras químicas",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Bandejas antiderrame por compatibilidad, carpeta MSDS actualizada, campana extractora calibrada con alarma activa y tope de guillotina",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(30),
        actividad: "Manejo y almacenamiento temporal de residuos biocontaminados",
        peligro: "Saturación de contenedores rojos de residuos peligrosos y biocontaminados",
        tipo_peligro: "Biológico",
        riesgo_asociado: "Exposición a agentes biológicos, pinchazos e infecciones ocupacionales",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Retiro programado al alcanzar el 75% de capacidad, registro de disposición con EO-RS y uso de EPP completo",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(31),
        actividad: "Ensayos fisicoquímicos y lavado de cristalería de laboratorio",
        peligro: "Rotura de material de vidrio sometido a choque térmico o desgaste",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Cortes en dedos y manos durante manipulación o enjuague",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Inspección semanal de cristalería y caja rígida exclusiva para descarte inmediato de vidrio dañado",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 11. Puesto 6 - Versión 1 (Vigente) - Producción (Planta Arequipa)
  {
    id_matriz: NumberInt(11),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2026-01-10T09:00:00Z"),
    vigente: true,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(6),
      nombre: "Operador de Torno CNC",
      area: "Producción",
      sede: "Planta Arequipa"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(32),
        actividad: "Mecanizado de piezas metálicas en celda de Torno CNC",
        peligro: "Falla en enclavamiento de puerta corrediza con husillo y partes rotativas en movimiento",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Atrapamiento severo, amputación o proyección de pieza a alta velocidad",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Verificación diaria de sensor de enclavamiento, parada de emergencia operativa y prohibición de anular enclavamientos",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(33),
        actividad: "Operación con fluido refrigerante y retiro de viruta metálica",
        peligro: "Exposición a neblinas de aceite refrigerante y manipulación de viruta filosa",
        tipo_peligro: "Químico",
        riesgo_asociado: "Irritación respiratoria, dermatitis y cortes profundos en manos",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Extractor de neblinas con filtro coalescente monitoreado y uso obligatorio de gancho metálico con guarda para retiro de viruta",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(34),
        actividad: "Mecanizado continuo en nave de producción CNC",
        peligro: "Exposición a niveles elevados de ruido industrial (> 85 dBA)",
        tipo_peligro: "Físico",
        riesgo_asociado: "Hipoacusia inducida por ruido ocupacional y fatiga auditiva",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Monitoreo anual de ruido, dotación permanente de tapones auditivos u orejeras certificadas y audiometrías ocupacionales",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 12. Puesto 7 - Versión 1 (Vigente) - Mantenimiento (Planta Ate)
  {
    id_matriz: NumberInt(12),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2026-02-15T09:00:00Z"),
    vigente: true,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(7),
      nombre: "Técnico Mecánico de Planta",
      area: "Mantenimiento",
      sede: "Planta Ate"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(35),
        actividad: "Mantenimiento correctivo y limpieza de prensas y válvulas neumáticas",
        peligro: "Energías peligrosas residuales (neumática, hidráulica y mecánica) sin bloqueo",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Aplastamiento, atrapamiento y amputación por accionamiento inesperado",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Kits individuales de bloqueo y etiquetado (LOTO), purga de presión residual, prueba de energía cero y auditorías quincenales",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(36),
        actividad: "Lubricación de equipos y manejo de aceite hidráulico en taller",
        peligro: "Fuga y rebalse de aceites lubricantes en pisos y bandejas antiderrame",
        tipo_peligro: "Químico",
        riesgo_asociado: "Caídas al mismo nivel por superficie resbalosa, dermatitis y contaminación ambiental",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Bandejas antiderrame con vaciado semanal programado, estación permanente de kit antiderrames y calzado antideslizante",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(37),
        actividad: "Izaje de motores y componentes pesados con puente grúa",
        peligro: "Uso de eslingas sintéticas o accesorios de izaje dañados o sin certificación",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Caída de carga suspendida con aplastamiento fatal",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Inspección mensual con codificación por color de eslingas, descarte inmediato de elementos dañados y delimitación de zona de izaje",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 13. Puesto 8 - Versión 1 (Vigente) - Distribución (Base Trujillo)
  {
    id_matriz: NumberInt(13),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2026-03-10T08:30:00Z"),
    vigente: true,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(8),
      nombre: "Conductor de Tractocamión A-IIIC",
      area: "Distribución",
      sede: "Base Trujillo"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(38),
        actividad: "Conducción de tractocamión en carreteras nacionales (tramo norte)",
        peligro: "Episodios de somnolencia, distracción o desconexión de dispositivos de seguridad activa",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Despiste, volcadura o choque vehicular con lesiones graves o fatales",
        nivel_riesgo_inicial: "Muy Alto",
        medidas_control: "Sensor antifatiga precintado con alerta en línea a central GPS, control de velocidad satelital y check-list pre-ruta",
        nivel_riesgo_residual: "Medio"
      },
      {
        id_peligro_riesgo: NumberInt(39),
        actividad: "Acceso a plataforma de carga y verificación de trincado de mercadería",
        peligro: "Ascenso y descenso mediante escaleras portátiles inestables o sin zapatas antideslizantes",
        tipo_peligro: "Locativo",
        riesgo_asociado: "Caída a distinto nivel con fracturas o contusiones severas",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Uso de escaleras certificadas con zapatas antideslizantes y ganchos de sujeción al chasis aplicando tres puntos de apoyo",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(40),
        actividad: "Planificación y cumplimiento de rutas interprovinciales nocturnas",
        peligro: "Jornadas prolongadas de conducción nocturna sin pausas programadas",
        tipo_peligro: "Psicosocial",
        riesgo_asociado: "Fatiga crónica, microsueño al volante y disminución de reflejos",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Hojas de ruta con paradas obligatorias de descanso de 20 minutos cada 4 horas y control de horas de sueño previo al despacho",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 14. Puesto 9 - Versión 1 (Vigente) - Seguridad y Salud en el Trabajo (Planta Ate)
  {
    id_matriz: NumberInt(14),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2026-05-12T09:00:00Z"),
    vigente: true,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(9),
      nombre: "Supervisor de Seguridad y Salud en el Trabajo",
      area: "Seguridad y Salud en el Trabajo",
      sede: "Planta Ate"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(41),
        actividad: "Inspecciones de campo en naves industriales y patios de maniobras",
        peligro: "Ingreso a zonas de tránsito de montacargas y prensas sin elementos de alta visibilidad",
        tipo_peligro: "Mecánico",
        riesgo_asociado: "Atropello por vehículos industriales y golpes contra maquinaria",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Protocolo de liderazgo visible exigiendo EPP completo, chaleco reflectivo clase 2 y circulación exclusiva por senderos peatonales",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(42),
        actividad: "Atención inicial de emergencias y verificación de extintores y sustancias químicas",
        peligro: "Exposición accidental a derrames químicos, humos o agentes extintores",
        tipo_peligro: "Químico",
        riesgo_asociado: "Irritación respiratoria, ocular o dérmica durante respuesta a emergencias",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Entrenamiento anual de brigadas, disponibilidad de respiradores multipropósito y hojas MSDS en puntos críticos",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(43),
        actividad: "Recorridos de auditoría y supervisión en instalaciones operativas",
        peligro: "Desplazamiento por escaleras fijas, pisos irregulares o zonas húmedas de planta",
        tipo_peligro: "Locativo",
        riesgo_asociado: "Resbalones, torceduras y caídas al mismo o distinto nivel",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Uso obligatorio de calzado de seguridad con suela antideslizante y uso de pasamanos en todos los desplazamientos",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  },

  // 15. Puesto 10 - Versión 1 (Vigente) - Administración y Finanzas (Sede San Isidro)
  {
    id_matriz: NumberInt(15),
    numero_version: NumberInt(1),
    fecha_elaboracion: new Date("2026-05-18T10:00:00Z"),
    vigente: true,
    motivo_actualizacion: null,
    puesto_trabajo: {
      id_puesto: NumberInt(10),
      nombre: "Analista Contable Senior",
      area: "Administración y Finanzas",
      sede: "Sede San Isidro"
    },
    peligros: [
      {
        id_peligro_riesgo: NumberInt(44),
        actividad: "Registro contable y análisis financiero prolongado frente a computadora",
        peligro: "Posturas sedentarias prolongadas y mobiliario ergonómico desajustado o averiado",
        tipo_peligro: "Ergonómico",
        riesgo_asociado: "Cervicalgia, lumbalgia y síndrome del túnel carpiano",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Sillas ergonómicas con pistón operativo, reposapiés, pantallas a altura ocular y pausas activas programadas",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(45),
        actividad: "Revisión documental y digitación en áreas de contabilidad y tesorería",
        peligro: "Iluminación deficiente (< 300 lux) o parpadeo de luminarias LED en oficinas",
        tipo_peligro: "Físico",
        riesgo_asociado: "Fatiga visual, sequedad ocular y cefaleas frecuentes",
        nivel_riesgo_inicial: "Medio",
        medidas_control: "Monitoreo anual de luxometría, mantenimiento preventivo de luminarias LED y control de reflejos con persianas",
        nivel_riesgo_residual: "Bajo"
      },
      {
        id_peligro_riesgo: NumberInt(46),
        actividad: "Uso de equipos de cómputo, impresoras y conexiones eléctricas en islas de trabajo",
        peligro: "Sobrecarga de tomacorrientes mediante extensiones triples o calefactores portátiles",
        tipo_peligro: "Eléctrico",
        riesgo_asociado: "Cortocircuito, sobrecalentamiento de cableado e inicio de incendio",
        nivel_riesgo_inicial: "Alto",
        medidas_control: "Prohibición de extensiones triples y calefactores portátiles, supresores certificados con protección termomagnética y canaletas ordenadoras",
        nivel_riesgo_residual: "Bajo"
      }
    ]
  }
]);