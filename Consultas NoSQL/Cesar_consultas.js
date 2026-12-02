// ============================================================
// SafeWork - CheckSystem | Consultas NoSQL (MongoDB)
// Integrante: Valencia Aranibar, César Josué (U202524200)
// ============================================================

use('SafeWork_CheckSystem');

// ------------------------------------------------------------
// CONSULTA 1 (REQ11): Sedes con Alta Eficiencia Correctiva en un Rango de Fechas
// Etapas usadas: createIndex, $match ($gte, $lte), $lookup, $unwind, $addFields, $group ($sum, $cond), $match ($expr, $gt), $project, $sort
// ------------------------------------------------------------

db.acciones_correctivas.createIndex({ fecha_asignacion: 1, estado_actual: 1 });
db.inspecciones.createIndex({ "hallazgos.id_hallazgo": 1 });
db.matrices_iperc.createIndex({ "peligros.id_peligro_riesgo": 1 });

const desde = new Date("2025-01-01T00:00:00Z");
const hasta = new Date("2026-12-31T23:59:59Z");

db.acciones_correctivas.aggregate([
  {
    $match: {
      fecha_asignacion: { $gte: desde, $lte: hasta }
    }
  },
  {
    $lookup: {
      from: "inspecciones",
      localField: "id_hallazgo",
      foreignField: "hallazgos.id_hallazgo",
      as: "inspeccion"
    }
  },
  {
    $unwind: "$inspeccion"
  },
  {
    $addFields: {
      hallazgo: {
        $first: {
          $filter: {
            input: "$inspeccion.hallazgos",
            as: "h",
            cond: { $eq: ["$$h.id_hallazgo", "$id_hallazgo"] }
          }
        }
      }
    }
  },
  {
    $lookup: {
      from: "matrices_iperc",
      localField: "hallazgo.id_peligro_riesgo",
      foreignField: "peligros.id_peligro_riesgo",
      as: "matriz"
    }
  },
  {
    $addFields: {
      sede: { $arrayElemAt: ["$matriz.puesto_trabajo.sede", 0] }
    }
  },
  {
    $match: {
      sede: { $exists: true }
    }
  },
  {
    $group: {
      _id: "$sede",
      total_acciones: { $sum: 1 },
      acciones_verificadas: {
        $sum: { $cond: [{ $eq: ["$estado_actual", "Verificado"] }, 1, 0] }
      },
      acciones_pendientes: {
        $sum: { $cond: [{ $eq: ["$estado_actual", "Pendiente"] }, 1, 0] }
      }
    }
  },
  {
    $match: {
      $expr: { $gt: ["$acciones_verificadas", "$acciones_pendientes"] }
    }
  },
  {
    $project: {
      _id: 0,
      sede: "$_id",
      total_acciones: 1,
      acciones_verificadas: 1,
      acciones_pendientes: 1,
      eficiencia_pct: {
        $round: [
          { $multiply: [{ $divide: ["$acciones_verificadas", "$total_acciones"] }, 100] },
          1
        ]
      }
    }
  },
  {
    $sort: { acciones_verificadas: -1, eficiencia_pct: -1 }
  }
]);

// ------------------------------------------------------------
// CONSULTA 2 (REQ13): Versionamiento Automático de Matriz IPERC (Atlas Trigger + Índice Parcial)
// Etapas usadas: createIndex (partialFilterExpression), Atlas Trigger (Insert, updateMany), find, sort, $match, $group ($sum)
// ------------------------------------------------------------

// Índice parcial no único: un índice único rechazaría la nueva versión vigente antes de que el trigger inactive la anterior.
db.matrices_iperc.createIndex(
  { "puesto_trabajo.id_puesto": 1, numero_version: -1 },
  {
    name: "idx_iperc_vigente_por_puesto",
    partialFilterExpression: { vigente: true }
  }
);

// Función del Trigger (Atlas > Triggers > Database | Insert | matrices_iperc | Full Document: ON):
/*
exports = async function (changeEvent) {
  const nueva = changeEvent.fullDocument;
  if (!nueva || nueva.vigente !== true) return;

  const col = context.services
    .get("mongodb-atlas")
    .db("SafeWork_CheckSystem")
    .collection("matrices_iperc");

  await col.updateMany(
    {
      "puesto_trabajo.id_puesto": nueva.puesto_trabajo.id_puesto,
      _id: { $ne: nueva._id },
      vigente: true
    },
    { $set: { vigente: false } }
  );
};
*/

// Estado antes de la prueba (puesto 1)
db.matrices_iperc.find(
  { "puesto_trabajo.id_puesto": 1 },
  { _id: 0, id_matriz: 1, numero_version: 1, vigente: 1 }
).sort({ numero_version: 1 });

// Prueba: nueva versión vigente (v3) del puesto 1, copiando la versión vigente actual para respetar la validación de esquema
const nuevaVersion = db.matrices_iperc.findOne({ "puesto_trabajo.id_puesto": 1, vigente: true });

delete nuevaVersion._id;
nuevaVersion.id_matriz = 16;
nuevaVersion.numero_version = 3;
nuevaVersion.fecha_elaboracion = new Date();
nuevaVersion.vigente = true;
nuevaVersion.motivo_actualizacion = "Actualización de medidas de control tras inspección periódica";

db.matrices_iperc.insertOne(nuevaVersion);

// Estado después de la prueba (esperar 2-3 segundos al trigger)
db.matrices_iperc.find(
  { "puesto_trabajo.id_puesto": 1 },
  { _id: 0, id_matriz: 1, numero_version: 1, vigente: 1 }
).sort({ numero_version: 1 });

// Verificación de integridad: no debe devolver ningún puesto
db.matrices_iperc.aggregate([
  {
    $match: { vigente: true }
  },
  {
    $group: {
      _id: "$puesto_trabajo.id_puesto",
      vigentes: { $sum: 1 }
    }
  },
  {
    $match: { vigentes: { $gt: 1 } }
  }
]);
