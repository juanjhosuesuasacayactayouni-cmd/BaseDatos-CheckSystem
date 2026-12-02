// ============================================================
// SafeWork - CheckSystem | Consultas NoSQL (MongoDB)
// Integrante: Vela Malca, Jose Fernando (U20251K378)
// Rol: QA Engineer & Compliance Auditor
// ============================================================

db = db.getSiblingDB("SafeWork_CheckSystem");

// ------------------------------------------------------------
// CONSULTA 1 (REQ05): Auditoría Cronológica del Historial de Estados de Acciones Correctivas
// Colecciones: acciones_correctivas, empleados
// ------------------------------------------------------------

// 1.1 Índices para optimizar el filtrado por severidad/acción y el cruce ($lookup) con empleados
db.acciones_correctivas.createIndex({ severidad: 1, id_accion: 1 });
db.empleados.createIndex({ id_empleado: 1 });

// 1.2 Pipeline de agregación: desanidado de historial_estados + enriquecimiento con empleados + orden cronológico
db.acciones_correctivas.aggregate([
  {
    $match: {
      severidad: { $in: ["Critica", "Crítica"] }
      // Nota: Si deseas filtrar por una acción específica, usa: id_accion: 1000
    }
  },
  {
    $unwind: "$historial_estados"
  },
  {
    $lookup: {
      from: "empleados",
      localField: "historial_estados.id_empleado",
      foreignField: "id_empleado",
      as: "empleado_info"
    }
  },
  {
    $unwind: {
      path: "$empleado_info",
      preserveNullAndEmptyArrays: true
    }
  },
  {
    $project: {
      _id: 0,
      id_accion: 1,
      severidad: 1,
      numero_cambio: "$historial_estados.numero_cambio",
      estado: "$historial_estados.estado",
      fecha_cambio: "$historial_estados.fecha_cambio",
      nombre_completo: {
        $trim: {
          input: {
            $concat: [
              { $ifNull: ["$empleado_info.nombres", ""] },
              " ",
              { $ifNull: ["$empleado_info.apellidos", ""] }
            ]
          }
        }
      },
      cargo: { $ifNull: ["$empleado_info.cargo", "No especificado"] },
      comentario: "$historial_estados.comentario"
    }
  },
  {
    $sort: {
      id_accion: 1,
      numero_cambio: 1,
      fecha_cambio: 1
    }
  }
]);


// ------------------------------------------------------------
// CONSULTA 2 (REQ17): Protección y Respaldo Inalterable ante Eliminación Física
// Colecciones: acciones_correctivas, auditoria_eliminaciones_sst
// ------------------------------------------------------------
// Alcance: respaldo posterior a DELETE. El Trigger no impide la eliminación
// ni garantiza por sí solo la inalterabilidad. RN09 requiere controles adicionales
// de acceso y, para impedir pérdidas, un respaldo y borrado transaccionales.

/*
=== CÓDIGO DEL MONGODB ATLAS DATABASE TRIGGER ===
Copiar únicamente la función exports en Atlas > Triggers > Trigger_0 > Function.
- Cluster: Cluster0 | Database: SafeWork_CheckSystem
- Watch Against: Collection | Collection: acciones_correctivas
- Operation Type: Delete Document
- Document Pre-Image: ON | Enable: ON
- Guardar los cambios antes de ejecutar la prueba.
- Confirmar el nombre del servicio vinculado (puede diferir del nombre del clúster).

exports = async function(changeEvent) {
  if (changeEvent.operationType !== "delete") {
    return;
  }

  const docEliminado = changeEvent.fullDocumentBeforeChange;
  if (!docEliminado) {
    throw new Error("No se recuperó el documento eliminado. Verificar Document Pre-Image.");
  }

  const servicio = context.services.get("Cluster0");
  if (!servicio) {
    throw new Error("Servicio Cluster0 no encontrado. Verificar el nombre del servicio vinculado en Atlas.");
  }

  const db = servicio.db("SafeWork_CheckSystem");
  const auditoria = db.collection("auditoria_eliminaciones_sst");

  await auditoria.insertOne({
    requisito: "REQ17",
    regla_negocio: "RN09 - Prohibición de eliminación física sin respaldo (MTPE, 2013)",
    id_accion: docEliminado.id_accion !== undefined ? docEliminado.id_accion : docEliminado._id,
    operacion: "DELETE",
    fecha_eliminacion: changeEvent.wallTime || new Date(),
    documento_respaldado: docEliminado
  });

  console.log("Respaldo generado correctamente");
};
*/

// 2.1 Preparación de la colección de auditoría (MongoDB Shell / Compass)
if (!db.getCollectionNames().includes("auditoria_eliminaciones_sst")) {
  db.createCollection("auditoria_eliminaciones_sst");
}

// 2.2 Inserción de un documento de prueba (no utilizar registros reales).
// Ejecutar después de guardar y habilitar el Trigger en Atlas.
{
  const idPrueba = 1000;
  if (db.acciones_correctivas.findOne({ id_accion: idPrueba })) {
    throw new Error("El ID 1000 ya existe. Cambiar idPrueba por un identificador libre.");
  }

  const prueba = db.acciones_correctivas.insertOne({
    id_accion: idPrueba,
    id_hallazgo: 1,
    id_responsable: 10,
    severidad: "Crítica",
    estado_actual: "Pendiente",
    descripcion: "Prueba de respaldo ante eliminación física REQ17",
    fecha_asignacion: new Date(),
    fecha_limite: new Date(),
    fecha_cierre: null,
    historial_estados: [
      {
        numero_cambio: 1,
        estado: "Pendiente",
        fecha_cambio: new Date(),
        id_empleado: 10,
        comentario: "Registro inicial de prueba"
      }
    ]
  });

  printjson(prueba);
  printjson(db.acciones_correctivas.findOne({ _id: prueba.insertedId }));

  // 2.3 Eliminación exclusiva del documento recién insertado.
  printjson(db.acciones_correctivas.deleteOne({
    _id: prueba.insertedId,
    id_accion: idPrueba
  }));

  // 2.4 Verificación del respaldo exacto, sin confundirlo con pruebas anteriores.
  // El Trigger es asíncrono: si el resultado es null, repetir esta consulta
  // con el ObjectId mostrado por la inserción y revisar Triggers > Logs.
  printjson(db.auditoria_eliminaciones_sst.findOne({
    "documento_respaldado._id": prueba.insertedId
  }));
}

// 2.5 Consulta de auditoría (ejecutar por separado después del procesamiento).
// Verifica todos los respaldos del REQ17, del más reciente al más antiguo.
db.auditoria_eliminaciones_sst.find({ requisito: "REQ17" })
  .sort({ fecha_eliminacion: -1 });
