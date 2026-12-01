db.acciones_correctivas.insertMany([
  // 1. Verificada a tiempo - Producción (Planta Ate) - 2025
  {
    id_accion: NumberInt(1),
    id_hallazgo: NumberInt(2),
    id_responsable: NumberInt(5),
    responsable_nombre: "Ricardo Alfonso Salazar León",
    severidad: "Alta",
    descripcion: "Ajustar y asegurar la guarda de protección de la amoladora angular N° 4 e implementar checklist diario pre-uso obligatorio antes de trabajos de desbaste.",
    fecha_asignacion: new Date("2025-06-13T08:00:00Z"),
    fecha_limite: new Date("2025-06-20T18:00:00Z"),
    fecha_cierre: new Date("2025-06-18T17:00:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-06-13T08:00:00Z"),
        comentario: "Acción asignada tras inspección periódica en Producción (Planta Ate)."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(5),
        fecha_cambio: new Date("2025-06-14T09:30:00Z"),
        comentario: "Se retiró temporalmente la amoladora angular N° 4 para ajuste de guarda y revisión mecánica."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(5),
        fecha_cambio: new Date("2025-06-17T15:00:00Z"),
        comentario: "Guarda ajustada y asegurada; formato de inspección pre-uso implementado en cabinas de soldeo."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-06-18T17:00:00Z"),
        comentario: "Verificado en campo con registro fotográfico; cierre conforme dentro del plazo."
      }
    ]
  },

  // 2. Verificada a tiempo - Logística y Almacén (Almacén Callao) - 2025
  {
    id_accion: NumberInt(2),
    id_hallazgo: NumberInt(3),
    id_responsable: NumberInt(6),
    responsable_nombre: "Patricia Elena Chávez Morales",
    severidad: "Critica",
    descripcion: "Implementar segregación física peatonal, repintado epóxico de senderos y espejos convexos en intersecciones del pasillo B para separar tránsito de montacargas y auxiliares.",
    fecha_asignacion: new Date("2025-07-19T08:30:00Z"),
    fecha_limite: new Date("2025-07-29T18:00:00Z"),
    fecha_cierre: new Date("2025-07-28T15:30:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2025-07-19T08:30:00Z"),
        comentario: "Asignación derivada de inspección inopinada en Logística y Almacén (Almacén Callao)."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2025-07-21T10:00:00Z"),
        comentario: "Se inició limpieza de piso, demarcación de pasillo B e instalación de barandas de segregación."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2025-07-26T16:45:00Z"),
        comentario: "Demarcación culminada, barandas fijadas y espejos convexos instalados en pasillo B."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2025-07-28T15:30:00Z"),
        comentario: "Inspección de cierre conforme; circulación peatonal y de montacargas segregada."
      }
    ]
  },

  // 3. Verificada a tiempo - Mantenimiento (Planta Ate) - 2025
  {
    id_accion: NumberInt(3),
    id_hallazgo: NumberInt(5),
    id_responsable: NumberInt(7),
    responsable_nombre: "Fernando Javier Castro Vargas",
    severidad: "Alta",
    descripcion: "Actualizar diagrama unifilar en puerta interna del tablero eléctrico general TG-02 y ejecutar rotulado normado de todos los circuitos derivados.",
    fecha_asignacion: new Date("2025-08-23T08:00:00Z"),
    fecha_limite: new Date("2025-08-30T18:00:00Z"),
    fecha_cierre: new Date("2025-08-29T16:15:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-08-23T08:00:00Z"),
        comentario: "Hallazgo de inspección periódica en tablero general TG-02 de Planta Ate."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2025-08-25T09:00:00Z"),
        comentario: "Levantamiento de circuitos en curso e impresión de etiquetas dieléctricas y plano unifilar."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2025-08-28T14:20:00Z"),
        comentario: "Diagrama unifilar plastificado colocado y 100% de circuitos derivados rotulados en TG-02."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-08-29T16:15:00Z"),
        comentario: "Tablero TG-02 rotulado y con diagrama unifilar conforme a norma técnica."
      }
    ]
  },

  // 4. Verificada a tiempo - Mantenimiento (Planta Ate) - 2025
  {
    id_accion: NumberInt(4),
    id_hallazgo: NumberInt(6),
    id_responsable: NumberInt(7),
    responsable_nombre: "Fernando Javier Castro Vargas",
    severidad: "Critica",
    descripcion: "Restringir el uso de escalera tipo tijera para trabajos sobre 1.8 m, dotar línea de vida y andamio rodante certificado para cambio de luminarias y reforzar permiso PETAR.",
    fecha_asignacion: new Date("2025-08-23T08:15:00Z"),
    fecha_limite: new Date("2025-08-27T18:00:00Z"),
    fecha_cierre: new Date("2025-08-26T16:00:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-08-23T08:15:00Z"),
        comentario: "Condición crítica por trabajo en altura a 3.2 m sin protección contra caídas."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2025-08-24T09:00:00Z"),
        comentario: "Se paralizó la tarea, se asignó arnés con línea de vida y se habilitó plataforma con barandas."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2025-08-25T15:30:00Z"),
        comentario: "Personal técnico reinducido en trabajo en altura y cambio de luminarias estandarizado con andamio."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-08-26T16:00:00Z"),
        comentario: "Verificado registro de reinducción y uso de equipo de protección contra caídas."
      }
    ]
  },

  // 5. Verificada a tiempo - Logística y Almacén (Almacén Callao) - 2025
  {
    id_accion: NumberInt(5),
    id_hallazgo: NumberInt(7),
    id_responsable: NumberInt(6),
    responsable_nombre: "Patricia Elena Chávez Morales",
    severidad: "Alta",
    descripcion: "Habilitar transpaletas hidráulicas dedicadas en zona de armado de pedidos y establecer límite máximo de 25 kg para manipulación manual con rotulado obligatorio de peso.",
    fecha_asignacion: new Date("2025-09-15T08:00:00Z"),
    fecha_limite: new Date("2025-09-25T18:00:00Z"),
    fecha_cierre: new Date("2025-09-23T14:40:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2025-09-15T08:00:00Z"),
        comentario: "Hallazgo de sobreesfuerzo ergonómico en inspección inopinada en Almacén Callao."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2025-09-17T11:30:00Z"),
        comentario: "Se reasignó transpaleta hidráulica disponible y se inició etiquetado de cajas mayores a 20 kg."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2025-09-22T16:00:00Z"),
        comentario: "Estación de armado equipada con transpaleta fija y señalética de límite de carga manual."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2025-09-23T14:40:00Z"),
        comentario: "Ayudas mecánicas operativas y utilizadas por auxiliares; cierre conforme."
      }
    ]
  },

  // 6. Verificada a tiempo - Calidad y Laboratorio (Planta Arequipa) - 2025
  {
    id_accion: NumberInt(6),
    id_hallazgo: NumberInt(9),
    id_responsable: NumberInt(8),
    responsable_nombre: "Lucía Beatriz Ramos Delgado",
    severidad: "Alta",
    descripcion: "Ubicar frascos de ácido sulfúrico y solventes orgánicos en bandejas antiderrame según compatibilidad química y colocar carpeta visible con hojas de seguridad (MSDS) actualizadas.",
    fecha_asignacion: new Date("2025-10-10T09:00:00Z"),
    fecha_limite: new Date("2025-10-17T18:00:00Z"),
    fecha_cierre: new Date("2025-10-16T16:00:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(3),
        fecha_cambio: new Date("2025-10-10T09:00:00Z"),
        comentario: "Acción generada tras inspección periódica en Calidad y Laboratorio (Planta Arequipa)."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(8),
        fecha_cambio: new Date("2025-10-12T10:30:00Z"),
        comentario: "Inventario de reactivos en curso y actualización de fichas MSDS del nuevo lote."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(8),
        fecha_cambio: new Date("2025-10-15T15:40:00Z"),
        comentario: "Reactivos segregados en bandejas de contención y carpeta MSDS ubicada en zona visible."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(3),
        fecha_cambio: new Date("2025-10-16T16:00:00Z"),
        comentario: "Conformidad verificada en laboratorio de Planta Arequipa."
      }
    ]
  },

  // 7. Verificada a tiempo - Producción (Planta Ate) - 2025
  {
    id_accion: NumberInt(7),
    id_hallazgo: NumberInt(11),
    id_responsable: NumberInt(5),
    responsable_nombre: "Ricardo Alfonso Salazar León",
    severidad: "Alta",
    descripcion: "Reposicionar y fijar con topes de piso el biombo ignífugo del puesto de soldadura N° 1 e incluir verificación de cortinas UV en la rutina de inicio de turno.",
    fecha_asignacion: new Date("2025-11-21T08:30:00Z"),
    fecha_limite: new Date("2025-11-28T18:00:00Z"),
    fecha_cierre: new Date("2025-11-26T17:10:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-11-21T08:30:00Z"),
        comentario: "Hallazgo de inspección inopinada por exposición a radiación UV en puesto de soldadura N° 1."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(5),
        fecha_cambio: new Date("2025-11-22T10:00:00Z"),
        comentario: "Biombo reposicionado y solicitada instalación de topes metálicos de posicionamiento."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(5),
        fecha_cambio: new Date("2025-11-25T16:30:00Z"),
        comentario: "Topes instalados y personal instruido en no iniciar soldeo sin cerramiento completo."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2025-11-26T17:10:00Z"),
        comentario: "Verificación en puesto N° 1 satisfactoria; cierre dentro del plazo."
      }
    ]
  },

  // 8. Verificada a tiempo - Producción (Planta Arequipa) - 2026
  {
    id_accion: NumberInt(8),
    id_hallazgo: NumberInt(14),
    id_responsable: NumberInt(5),
    responsable_nombre: "Ricardo Alfonso Salazar León",
    severidad: "Critica",
    descripcion: "Reemplazar sensor de enclavamiento de la puerta corrediza en Torno CNC-02 y efectuar prueba de parada inmediata del husillo antes de rehabilitar el equipo.",
    fecha_asignacion: new Date("2026-02-27T08:30:00Z"),
    fecha_limite: new Date("2026-03-04T18:00:00Z"),
    fecha_cierre: new Date("2026-03-03T16:45:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(3),
        fecha_cambio: new Date("2026-02-27T08:30:00Z"),
        comentario: "Torno CNC-02 bloqueado tras inspección periódica por retardo en sensor de puerta."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(5),
        fecha_cambio: new Date("2026-02-28T09:40:00Z"),
        comentario: "Técnico de automatización inició reemplazo de interruptor de seguridad electromecánico."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(5),
        fecha_cambio: new Date("2026-03-02T17:00:00Z"),
        comentario: "Sensor sustituido y calibrado con parada instantánea al abrir puerta corrediza."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(3),
        fecha_cambio: new Date("2026-03-03T16:45:00Z"),
        comentario: "Prueba funcional exitosa en celda CNC de Planta Arequipa; equipo habilitado."
      }
    ]
  },

  // 9. Verificada a tiempo - Logística y Almacén (Almacén Callao) - 2026
  {
    id_accion: NumberInt(9),
    id_hallazgo: NumberInt(17),
    id_responsable: NumberInt(6),
    responsable_nombre: "Patricia Elena Chávez Morales",
    severidad: "Alta",
    descripcion: "Retirar parihuelas vacías, demarcar zona libre obligatoria de 1.5 m con baranda desmontable y ejecutar prueba de flujo en ducha lavaojos de estación de carga de baterías.",
    fecha_asignacion: new Date("2026-03-16T08:00:00Z"),
    fecha_limite: new Date("2026-03-20T18:00:00Z"),
    fecha_cierre: new Date("2026-03-19T16:00:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2026-03-16T08:00:00Z"),
        comentario: "Equipo de respuesta ante salpicadura de electrolito obstruido en inspección inopinada."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2026-03-17T09:30:00Z"),
        comentario: "Parihuelas reubicadas de inmediato y programado pintado de perímetro libre."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2026-03-18T17:30:00Z"),
        comentario: "Zona despejada, señalizada con baranda desmontable y prueba de presión conforme."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2026-03-19T16:00:00Z"),
        comentario: "Ducha lavaojos despejada y operativa; acción cerrada a tiempo."
      }
    ]
  },

  // 10. Verificada FUERA DE PLAZO - Mantenimiento (Planta Ate) - 2026
  {
    id_accion: NumberInt(10),
    id_hallazgo: NumberInt(18),
    id_responsable: NumberInt(7),
    responsable_nombre: "Fernando Javier Castro Vargas",
    severidad: "Critica",
    descripcion: "Dotar kits individuales de bloqueo y etiquetado (LOTO) con válvulas de purga bloqueables a todo el personal técnico y ejecutar reinducción práctica obligatoria.",
    fecha_asignacion: new Date("2026-03-29T08:30:00Z"),
    fecha_limite: new Date("2026-04-03T18:00:00Z"),
    fecha_cierre: new Date("2026-04-07T17:00:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-03-29T08:30:00Z"),
        comentario: "Desviación crítica al estándar LOTO durante intervención en válvula neumática de prensa."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2026-03-31T09:00:00Z"),
        comentario: "Demora en entrega de candados dieléctricos adicionales por proveedor; taller programado."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2026-04-06T16:00:00Z"),
        comentario: "Kits LOTO entregados bajo cargo firmado y evaluación práctica completada al 100%."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-04-07T17:00:00Z"),
        comentario: "Auditoría de campo conforme; cerrada con 4 días de retraso respecto a la fecha límite."
      }
    ]
  },

  // 11. Verificada FUERA DE PLAZO - Mantenimiento (Planta Ate) - 2026
  {
    id_accion: NumberInt(11),
    id_hallazgo: NumberInt(19),
    id_responsable: NumberInt(7),
    responsable_nombre: "Fernando Javier Castro Vargas",
    severidad: "Critica",
    descripcion: "Destruir eslinga sintética de 2 toneladas deshilachada del puente grúa, adquirir reemplazo certificado e implantar codificación por color de inspección mensual.",
    fecha_asignacion: new Date("2026-03-29T08:45:00Z"),
    fecha_limite: new Date("2026-04-02T18:00:00Z"),
    fecha_cierre: new Date("2026-04-05T15:00:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-03-29T08:45:00Z"),
        comentario: "Eslinga decomisada durante inspección periódica por daño en borde y falta de etiqueta."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2026-03-30T10:00:00Z"),
        comentario: "Eslinga dañada cortada para impedir reuso; compra de repuesto certificado en trámite."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2026-04-04T16:20:00Z"),
        comentario: "Nueva eslinga certificada de 2 toneladas ingresada con cinta de inspección mensual."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-04-05T15:00:00Z"),
        comentario: "Certificado de carga y etiquetado verificados; cierre con 3 días de retraso."
      }
    ]
  },

  // 12. Verificada FUERA DE PLAZO - Distribución (Base Trujillo) - 2026
  {
    id_accion: NumberInt(12),
    id_hallazgo: NumberInt(22),
    id_responsable: NumberInt(9),
    responsable_nombre: "Miguel Ángel Gutiérrez Flores",
    severidad: "Critica",
    descripcion: "Reconectar y precintar alimentación del sensor antifatiga en tractocamión placa T4B-892 e integrar alerta automática de desconexión en central de monitoreo GPS.",
    fecha_asignacion: new Date("2026-04-30T08:00:00Z"),
    fecha_limite: new Date("2026-05-05T18:00:00Z"),
    fecha_cierre: new Date("2026-05-08T16:20:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(4),
        fecha_cambio: new Date("2026-04-30T08:00:00Z"),
        comentario: "Unidad T4B-892 observada en inspección periódica en Base Trujillo por sensor desconectado."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(9),
        fecha_cambio: new Date("2026-05-02T09:15:00Z"),
        comentario: "Proveedor de telemetría demoró programación de técnico para instalación de precinto."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(9),
        fecha_cambio: new Date("2026-05-07T17:00:00Z"),
        comentario: "Sensor reconectado con precinto de seguridad y alerta en línea validada con central GPS."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(4),
        fecha_cambio: new Date("2026-05-08T16:20:00Z"),
        comentario: "Verificación de telemetría y precinto conforme; cierre con 3 días de retraso."
      }
    ]
  },

  // 13. Verificada FUERA DE PLAZO - Administración y Finanzas (Sede San Isidro) - 2026
  {
    id_accion: NumberInt(13),
    id_hallazgo: NumberInt(29),
    id_responsable: NumberInt(10),
    responsable_nombre: "Claudia Milagros Navarro Silva",
    severidad: "Alta",
    descripcion: "Retirar extensiones triples y calefactores portátiles en piso 4 de Sede San Isidro, instalando supresores certificados con protección termomagnética y canaletas ordenadoras.",
    fecha_asignacion: new Date("2026-06-25T09:00:00Z"),
    fecha_limite: new Date("2026-07-02T18:00:00Z"),
    fecha_cierre: new Date("2026-07-06T16:30:00Z"),
    estado_actual: "Verificado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(4),
        fecha_cambio: new Date("2026-06-25T09:00:00Z"),
        comentario: "Hallazgo de sobrecarga eléctrica en oficinas durante inspección periódica."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(10),
        fecha_cambio: new Date("2026-06-28T14:00:00Z"),
        comentario: "Demora en aprobación de orden de compra para supresores certificados y canaletas."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(10),
        fecha_cambio: new Date("2026-07-05T15:00:00Z"),
        comentario: "Extensiones triples y calefactor retirados; supresores certificados instalados en todas las islas."
      },
      {
        numero_cambio: NumberInt(4),
        estado: "Verificado",
        id_empleado: NumberInt(4),
        fecha_cambio: new Date("2026-07-06T16:30:00Z"),
        comentario: "Subsanación conforme en piso 4; cerrada con 4 días de retraso."
      }
    ]
  },

  // 14. Subsanada (pendiente de verificación) - Calidad y Laboratorio (Planta Arequipa) - 2026
  {
    id_accion: NumberInt(14),
    id_hallazgo: NumberInt(26),
    id_responsable: NumberInt(8),
    responsable_nombre: "Lucía Beatriz Ramos Delgado",
    severidad: "Alta",
    descripcion: "Recalibrar sensor de flujo de la campana extractora N° 1, bloquear el silenciamiento de la alarma sonora e instalar tope mecánico de altura segura en la guillotina.",
    fecha_asignacion: new Date("2026-06-09T08:00:00Z"),
    fecha_limite: new Date("2026-06-18T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "Subsanado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(3),
        fecha_cambio: new Date("2026-06-09T08:00:00Z"),
        comentario: "Alarma de campana extractora N° 1 silenciada detectada en inspección inopinada."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(8),
        fecha_cambio: new Date("2026-06-11T10:30:00Z"),
        comentario: "Se programó servicio técnico de calibración de velocidad facial y colocación de tope."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(8),
        fecha_cambio: new Date("2026-06-17T15:40:00Z"),
        comentario: "Sensor calibrado, alarma reactivada y tope instalado; a la espera de verificación por SST."
      }
    ]
  },

  // 15. Subsanada (pendiente de verificación) - Seguridad y Salud en el Trabajo (Planta Ate) - 2026
  {
    id_accion: NumberInt(15),
    id_hallazgo: NumberInt(30),
    id_responsable: NumberInt(1),
    responsable_nombre: "Carlos Mendoza Ríos",
    severidad: "Media",
    descripcion: "Reponer stock de chalecos reflectivos clase 2 para brigadistas y reforzar protocolo de ingreso obligatorio con EPP completo a la nave de prensas.",
    fecha_asignacion: new Date("2026-07-17T08:30:00Z"),
    fecha_limite: new Date("2026-07-24T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "Subsanado",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(4),
        fecha_cambio: new Date("2026-07-17T08:30:00Z"),
        comentario: "Hallazgo de auditoría cruzada corporativa al equipo de campo SST en Planta Ate."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-07-19T09:15:00Z"),
        comentario: "Entrega de chalecos adicionales a brigadistas y programación de charla de liderazgo visible."
      },
      {
        numero_cambio: NumberInt(3),
        estado: "Subsanado",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-07-23T16:10:00Z"),
        comentario: "Cargos de entrega firmados y protocolo reforzado; se solicita verificación corporativa."
      }
    ]
  },

  // 16. En Proceso - Logística y Almacén (Almacén Callao) - 2026
  {
    id_accion: NumberInt(16),
    id_hallazgo: NumberInt(31),
    id_responsable: NumberInt(6),
    responsable_nombre: "Patricia Elena Chávez Morales",
    severidad: "Media",
    descripcion: "Reemplazar pernos de anclaje flojos en protector metálico de cabecera del rack A-01 e inspeccionar verticalidad estructural de la columna afectada.",
    fecha_asignacion: new Date("2026-08-22T09:00:00Z"),
    fecha_limite: new Date("2026-09-02T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "En Proceso",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2026-08-22T09:00:00Z"),
        comentario: "Protector de columna A-01 con anclaje flojo detectado en inspección inopinada."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2026-08-25T11:20:00Z"),
        comentario: "Zona acordonada y evaluación técnica de anclajes químicos en coordinación con contratista."
      }
    ]
  },

  // 17. En Proceso - Logística y Almacén (Almacén Callao) - 2026
  {
    id_accion: NumberInt(17),
    id_hallazgo: NumberInt(32),
    id_responsable: NumberInt(6),
    responsable_nombre: "Patricia Elena Chávez Morales",
    severidad: "Media",
    descripcion: "Decomisar cuchillas convencionales en Almacén Callao, reponer stock de cúters de seguridad con hoja oculta y realizar auditoría de cumplimiento en recepción.",
    fecha_asignacion: new Date("2026-08-22T09:15:00Z"),
    fecha_limite: new Date("2026-09-01T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "En Proceso",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(2),
        fecha_cambio: new Date("2026-08-22T09:15:00Z"),
        comentario: "Uso de herramienta cortante no autorizada detectado durante inspección inopinada."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(6),
        fecha_cambio: new Date("2026-08-26T10:45:00Z"),
        comentario: "Cuchillas retiradas; pendiente ingreso de nuevo lote de cúters de hoja oculta."
      }
    ]
  },

  // 18. En Proceso - Mantenimiento (Planta Ate) - 2026
  {
    id_accion: NumberInt(18),
    id_hallazgo: NumberInt(33),
    id_responsable: NumberInt(7),
    responsable_nombre: "Fernando Javier Castro Vargas",
    severidad: "Media",
    descripcion: "Ejecutar vaciado y disposición de aceite residual de la bandeja antiderrame, fijar frecuencia semanal de limpieza e instalar estación de kit antiderrames junto al depósito.",
    fecha_asignacion: new Date("2026-09-11T08:00:00Z"),
    fecha_limite: new Date("2026-09-21T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "En Proceso",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(1),
        fecha_cambio: new Date("2026-09-11T08:00:00Z"),
        comentario: "Bandeja antiderrame al 80% y ausencia de paños absorbentes en inspección periódica."
      },
      {
        numero_cambio: NumberInt(2),
        estado: "En Proceso",
        id_empleado: NumberInt(7),
        fecha_cambio: new Date("2026-09-14T14:00:00Z"),
        comentario: "Bandeja vaciada; en trámite compra de gabinete y reposición de paños oleofílicos."
      }
    ]
  },

  // 19. Pendiente - Distribución (Base Trujillo) - 2026
  {
    id_accion: NumberInt(19),
    id_hallazgo: NumberInt(34),
    id_responsable: NumberInt(9),
    responsable_nombre: "Miguel Ángel Gutiérrez Flores",
    severidad: "Alta",
    descripcion: "Actualizar formato de hoja de ruta interprovincial incorporando paradas obligatorias de descanso de 20 minutos cada 4 horas en tramo norte y auditar cumplimiento antes de despacho.",
    fecha_asignacion: new Date("2026-09-26T08:00:00Z"),
    fecha_limite: new Date("2026-10-05T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "Pendiente",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(4),
        fecha_cambio: new Date("2026-09-26T08:00:00Z"),
        comentario: "Hoja de ruta nocturna emitida sin ventana de parada segura en inspección inopinada."
      }
    ]
  },

  // 20. Pendiente - Producción (Planta Arequipa) - 2026
  {
    id_accion: NumberInt(20),
    id_hallazgo: NumberInt(36),
    id_responsable: NumberInt(5),
    responsable_nombre: "Ricardo Alfonso Salazar León",
    severidad: "Media",
    descripcion: "Reemplazar filtro coalescente saturado del extractor de neblinas en Torno CNC-01, dotar gancho metálico con guarda para retiro de viruta y reforzar supervisión de uso.",
    fecha_asignacion: new Date("2026-11-06T08:15:00Z"),
    fecha_limite: new Date("2026-11-16T18:00:00Z"),
    fecha_cierre: null,
    estado_actual: "Pendiente",
    historial_estados: [
      {
        numero_cambio: NumberInt(1),
        estado: "Pendiente",
        id_empleado: NumberInt(3),
        fecha_cambio: new Date("2026-11-06T08:15:00Z"),
        comentario: "Filtro coalescente saturado y retiro manual de viruta detectados en inspección inopinada."
      }
    ]
  }
]);