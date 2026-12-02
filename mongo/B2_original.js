const cargaAlvo = "Milho";
const pipelineOriginalB2 = [
  { $project: { patio: 1, carga: 1 } },
  {
    $group: {
      _id: { patio: "$patio", carga: "$carga" },
      peso_soma: { $sum: "peso_kg" },
      qtd: { $sum: 1 }
    }
  },
  { $limit: 3 },
  { $sort: { peso_soma: -1 } },
  { $match: { "_id.carga": cargaAlvo } }
];

print("B2-PIPELINE ORIGINAL");
printjson(db.despachos.aggregate(pipelineOriginalB2).toArray());
