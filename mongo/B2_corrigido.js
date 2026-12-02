const cargaAlvo = "Milho";
const pipelineCorrigidoB2 = [
  { $match: { carga: cargaAlvo } },
  {
    $group: {
      _id: "$patio",
      peso_soma: { $sum: "$peso_kg" },
      qtd: { $sum: 1 }
    }
  },
  { $sort: { peso_soma: -1 } },
  { $limit: 3 },
  { $project: { _id: 0, patio: "$_id", peso_soma: 1, qtd: 1 } }
];

print("B2-PIPELINE CORRIGIDO");
printjson(db.despachos.aggregate(pipelineCorrigidoB2).toArray());
