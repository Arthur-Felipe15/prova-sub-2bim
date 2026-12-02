db.despachos.createIndex(
  { carga: 1, registrado_em: 1, patio: 1, peso_kg: 1 },
  { name: "b1_carga_data_relatorio" }
);

const pipelineB1 = [
  { $match: { carga: "Milho", registrado_em: { $gte: ISODate("2026-06-01T00:00:00Z") } } },
  {
    $group: {
      _id: "$patio",
      total_despachos: { $sum: 1 },
      peso_total: { $sum: "$peso_kg" },
      peso_medio: { $avg: "$peso_kg" },
      menor_peso: { $min: "$peso_kg" }
    }
  },
  { $sort: { peso_total: -1 } },
  { $limit: 3 },
  { $project: { _id: 0, patio: "$_id", total_despachos: 1, peso_total: 1, peso_medio: 1, menor_peso: 1 } }
];

print("B1-EXPLAIN");
printjson(db.despachos.explain("executionStats").aggregate(pipelineB1));
print("B1-RESULTADO");
printjson(db.despachos.aggregate(pipelineB1).toArray());
