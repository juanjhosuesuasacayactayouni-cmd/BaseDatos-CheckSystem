// ============================================================
// SafeWork - CheckSystem | Consultas NoSQL (MongoDB)
// Integrante: Romero Tuanama, Andrea Paola (U20251I904)
// ============================================================
use'SafeWork_CheckSystem'

// ------------------------------------------------------------
// CONSULTA 1 (REQ01): Zonas con Mayor Incidencia Preventiva (Inspecciones y Hallazgos por Sede y Área)
// ------------------------------------------------------------
   
db.inspecciones.createIndex({
    fecha_inspeccion: 1})
db.inspecciones.aggregate([
    {
        $match: {
            fecha_inspeccion: {
                $gte: ISODate("2026-01-01T00:00:00Z"),
                $lt: ISODate("2027-01-01T00:00:00Z")
            }
        }
    },
    {
        $group: {
            _id: {
                id_area: "$id_area",
                area: "$area_nombre"
            },
            total_inspecciones: {
                $sum: 1
            },
            total_hallazgos: {
                $sum: {
                    $size: {
                        $ifNull: ["$hallazgos", []]
                    }
                }
            }
        }
    },
    {
        $match: {
            total_inspecciones: { $gt: 1 }
        }
    },
    {
        $lookup: {
            from: "matrices_iperc",
            localField: "_id.area",
            foreignField: "puesto_trabajo.area",
            as: "matrices"
        }
    },
    {
        $set: {
            sedes_posibles: {
                $setUnion: [
                    "$matrices.puesto_trabajo.sede",
                    []
                ]
            }
        }
    },
    {
        $project: {
            _id: 0,
            sede: {
                $cond: [
                    {
                        $eq: [
                            { $size: "$sedes_posibles" },
                            1
                        ]
                    },
                    { $arrayElemAt: ["$sedes_posibles", 0] },
                    "No determinada"
                ]
            },
            area: "$_id.area",
            total_inspecciones: 1,
            total_hallazgos: 1
        }
    },
    {
        $sort: {
            total_hallazgos: -1,
            total_inspecciones: -1,
            area: 1
        }
    }
]).toArray()

// ------------------------------------------------------------
// CONSULTA 2 (REQ02): Trazabilidad Histórica de Versiones de la Matriz IPERC por Puesto de Trabajo
// ------------------------------------------------------------

db.matrices_iperc.createIndex({
    "puesto_trabajo.id_puesto": 1,
    numero_version: -1})

db.matrices_iperc.aggregate([
    {
        $match: {
            "puesto_trabajo.id_puesto": 1
        }
    },
    {
        $sort: {
            numero_version: -1
        }
    },
    {
        $project: {
            _id: 0,
            numero_version: 1,
            vigente: 1,
            fecha_elaboracion: 1,
            elaborador: {
                $ifNull: [
                    "$elaborador",
                    "No registrado"
                ]
            },
            motivo_actualizacion: 1
        }
    }
]).toArray()