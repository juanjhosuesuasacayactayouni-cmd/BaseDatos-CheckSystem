// ============================================================
// SafeWork - CheckSystem | Consultas NoSQL (MongoDB)
// Integrante: Suasaca Yactayo, Juan Jhosue (U20251G370)
// ============================================================

use('SafeWork_CheckSystem');

// ------------------------------------------------------------
// CONSULTA 1 (REQ09): Productividad de Inspectores por Tipo de Inspección (Periódica vs. Inopinada)
// Etapas usadas: $group ($sum), $project, $sort
// ------------------------------------------------------------

db.inspecciones.aggregate([
  {
    $group: {
      _id: {
        id_inspector: "$id_inspector",
        inspector_nombre: "$inspector_nombre",
        tipo_inspeccion: "$tipo_inspeccion"
      },
      total_inspecciones: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      id_inspector: "$_id.id_inspector",
      inspector_nombre: "$_id.inspector_nombre",
      tipo_inspeccion: "$_id.tipo_inspeccion",
      total_inspecciones: 1
    }
  },
  {
    $sort: { total_inspecciones: -1 }
  }
]);

// ------------------------------------------------------------
// CONSULTA 2 (REQ10): Áreas con Siniestralidad Superior al Promedio Global de la Empresa
// Etapas usadas: $group ($sum, $avg), $match ($gt), $project, $sort
// ------------------------------------------------------------

db.incidentes.aggregate([
  {
    $group: {
      _id: {
        sede: "$ubicacion.sede",
        area: "$ubicacion.area"
      },
      total_incidentes: { $sum: 1 }
    }
  },
  {
    $match: {
      total_incidentes: {
        $gt: db.incidentes.aggregate([
          {
            $group: {
              _id: { sede: "$ubicacion.sede", area: "$ubicacion.area" },
              total: { $sum: 1 }
            }
          },
          {
            $group: {
              _id: null,
              promedio_global: { $avg: "$total" }
            }
          }
        ]).toArray()[0].promedio_global
      }
    }
  },
  {
    $project: {
      _id: 0,
      sede: "$_id.sede",
      area: "$_id.area",
      total_incidentes: 1
    }
  },
  {
    $sort: { total_incidentes: -1 }
  }
]);