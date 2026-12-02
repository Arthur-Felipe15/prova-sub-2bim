db.despachos.createIndex(
  { operacao: 1, patio: 1, vagao: 1 },
  { name: "a4_triagem_coberta" }
);

print("A4-com _id: 0");
printjson(db.despachos.find(
  { operacao: "triagem", patio: "P2" },
  { _id: 0, vagao: 1 }
).explain("executionStats"));

print("A4-sem exclusão de _id");
printjson(db.despachos.find(
  { operacao: "triagem", patio: "P2" },
  { vagao: 1 }
).explain("executionStats"));
