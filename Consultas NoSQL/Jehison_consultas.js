// ------------------------------------------------------------
// CONSULTA 1 (REQ06): Control de Acciones Correctivas Vencidas
// con Optimización por Índice Compuesto
// ------------------------------------------------------------

// 1.1 Índice compuesto: primero el campo de igualdad/$in (estado_actual)
//     y luego el campo de rango (fecha_limite), evitando COLLSCAN.
db.acciones_correctivas.createIndex(
  { estado_actual: 1, fecha_limite: 1 },
  { name: 'idx_estado_fechalimite' }
);

// 1.2 Fecha de corte (usa new Date() para "hoy" o fija una fecha de 2026
//     donde existan acciones vencidas en tu dataset).
const fechaCorte = new Date();
// const fechaCorte = ISODate('2026-12-01T00:00:00Z');

// 1.3 Pipeline de acciones vencidas
db.acciones_correctivas.aggregate([
  {
    $match: {
      estado_actual: { $in: ['Pendiente', 'En Proceso'] },
      fecha_limite: { $lt: fechaCorte }
    }
  },
  {
    $lookup: {
      from: 'inspecciones',
      localField: 'id_hallazgo',
      foreignField: 'hallazgos.id_hallazgo',
      as: 'inspeccion'
    }
  },
  { $unwind: { path: '$inspeccion', preserveNullAndEmptyArrays: true } },
  {
    $addFields: {
      hallazgo_detalle: {
        $first: {
          $filter: {
            input: '$inspeccion.hallazgos',
            as: 'h',
            cond: { $eq: ['$$h.id_hallazgo', '$id_hallazgo'] }
          }
        }
      }
    }
  },
  {
    $addFields: {
      dias_retraso: {
        $dateDiff: { startDate: '$fecha_limite', endDate: fechaCorte, unit: 'day' }
      },
      severidad_orden: {
        $switch: {
          branches: [
            { case: { $eq: ['$severidad', 'Crítica'] }, then: 4 },
            { case: { $eq: ['$severidad', 'Alta'] }, then: 3 },
            { case: { $eq: ['$severidad', 'Media'] }, then: 2 },
            { case: { $eq: ['$severidad', 'Baja'] }, then: 1 }
          ],
          default: 0
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      id_accion: 1,
      id_hallazgo: 1,
      descripcion_hallazgo: '$hallazgo_detalle.descripcion',
      area: '$inspeccion.area_nombre',
      responsable_nombre: 1,
      severidad: 1,
      estado_actual: 1,
      fecha_limite: 1,
      dias_retraso: 1,
      severidad_orden: 1
    }
  },
  // Más vencidas primero; a igual retraso, mayor severidad
  { $sort: { dias_retraso: -1, severidad_orden: -1 } }
]);


// ------------------------------------------------------------
// CONSULTA 2 (REQ16): Alerta Proactiva de Acciones Próximas a Vencer
// (Scheduled Trigger en Atlas)
// ------------------------------------------------------------

// 2.1 PRUEBA EN mongosh / Compass con fecha base controlada.
var fechaBase = new Date('2026-08-31T12:00:00Z');
var diasVentana = 2;
var desde = new Date(Date.UTC(fechaBase.getUTCFullYear(), fechaBase.getUTCMonth(), fechaBase.getUTCDate() + 1));
var hasta = new Date(Date.UTC(fechaBase.getUTCFullYear(), fechaBase.getUTCMonth(), fechaBase.getUTCDate() + 1 + diasVentana));

var pipelineAlertas = [
  // Acciones abiertas cuyo plazo cae dentro de la ventana
  {
    $match: {
      estado_actual: { $in: ['Pendiente', 'En Proceso'] },
      fecha_limite: { $gte: desde, $lt: hasta }
    }
  },
  {
    $lookup: {
      from: 'empleados',
      localField: 'id_responsable',
      foreignField: 'id_empleado',
      as: 'empleado'
    }
  },
  { $unwind: '$empleado' },
  {
    $group: {
      _id: '$id_responsable',
      nombre: { $first: { $concat: ['$empleado.nombres', ' ', '$empleado.apellidos'] } },
      correo: { $first: '$empleado.correo' },
      total_acciones: { $sum: 1 },
      acciones: {
        $push: {
          id_accion: '$id_accion',
          id_hallazgo: '$id_hallazgo',
          severidad: '$severidad',
          fecha_limite: '$fecha_limite',
          estado_actual: '$estado_actual'
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      id_responsable: '$_id',
      nombre: 1,
      correo: 1,
      total_acciones: 1,
      acciones: 1,
      fecha_generacion: '$$NOW',
      estado_notificacion: { $literal: 'Pendiente de envío' }
    }
  }
];

var alertas = db.acciones_correctivas.aggregate(pipelineAlertas).toArray();
if (alertas.length > 0) {
  db.alertas_vencimiento.insertMany(alertas);
}
// Resultado para la captura:
db.alertas_vencimiento.find({}, { _id: 0 }).sort({ fecha_generacion: -1 });