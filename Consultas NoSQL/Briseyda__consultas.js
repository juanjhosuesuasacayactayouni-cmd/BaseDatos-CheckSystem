// ============================================================================
// SAFEWORK CHECKSYSTEM - CONSULTAS MONGODB 
// Integrante: Briseyda Espinoza Cahuana (U20251J357)
// ============================================================================

use SafeWork_CheckSystem;

// ----------------------------------------------------------------------------
// REQ03: Consultar peligros de nivel de riesgo inicial Alto o Crítico en
// matrices IPERC vigentes, mostrando puesto de trabajo, ubicación y controles.
// ----------------------------------------------------------------------------
db.matrices_iperc.aggregate([
  { $match: { vigente: true } },
  { $unwind: "$peligros" },
  { $match: { "peligros.nivel_riesgo_inicial": { $in: ["Alto", "Crítico"] } } },
  {
    $project: {
      _id: 0,
      id_matriz: 1,
      numero_version: 1,
      puesto: "$puesto_trabajo.nombre",
      area: "$puesto_trabajo.area",
      sede: "$puesto_trabajo.sede",
      actividad: "$peligros.actividad",
      peligro: "$peligros.peligro",
      tipo_peligro: "$peligros.tipo_peligro",
      riesgo_asociado: "$peligros.riesgo_asociado",
      nivel_riesgo_inicial: "$peligros.nivel_riesgo_inicial",
      medidas_control: "$peligros.medidas_control",
      nivel_riesgo_residual: "$peligros.nivel_riesgo_residual"
    }
  },
  { $sort: { nivel_riesgo_inicial: 1, puesto: 1 } }
]);

// ----------------------------------------------------------------------------
// REQ08: Listar las medidas preventivas implementadas en incidentes cuya
// evaluación de efectividad ya fue realizada (distinta a "Pendiente de evaluar").
// ----------------------------------------------------------------------------
db.incidentes.aggregate([
  { $unwind: "$medidas_preventivas" },
  { $match: { "medidas_preventivas.evaluacion_efectividad": { $ne: "Pendiente de evaluar" } } },
  {
    $project: {
      _id: 0,
      id_incidente: 1,
      fecha_hora: 1,
      categoria: 1,
      area: "$ubicacion.area",
      sede: "$ubicacion.sede",
      id_medida: "$medidas_preventivas.id_medida",
      medida_preventiva: "$medidas_preventivas.descripcion",
      id_responsable: "$medidas_preventivas.id_responsable",
      fecha_implementacion: "$medidas_preventivas.fecha_implementacion",
      evaluacion_efectividad: "$medidas_preventivas.evaluacion_efectividad"
    }
  },
  { $sort: { fecha_hora: -1 } }
]);
