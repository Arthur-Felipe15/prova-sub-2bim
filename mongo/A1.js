// Rode em viasul. Salve cada bloco de explain como evidência separada.
const baseA1 = {
  patio: "P2",
  carga: "Milho",
  registrado_em: { $gte: ISODate("2026-06-01T00:00:00Z") }
};

// A1-a precisa começar sem índices secundários. O gerador recria as coleções;
// esta linha também limpa índices de teste caso você precise reiniciar A1.
db.despachos.dropIndexes();

// Etapa A: baseline. Em banco recém-gerado, existe apenas o índice _id.
print("A1-a SEM ÍNDICE SECUNDÁRIO");
printjson(db.despachos.find(baseA1).sort({ peso_kg: -1 }).limit(15).explain("executionStats"));

// Etapa B: índice na ordem do filtro.
db.despachos.createIndex(
  { patio: 1, carga: 1, registrado_em: 1, peso_kg: -1 },
  { name: "a1_ordem_filtro" }
);
print("A1-b ORDEM DO FILTRO");
printjson(db.despachos.find(baseA1).sort({ peso_kg: -1 }).limit(15).explain("executionStats"));
db.despachos.dropIndex("a1_ordem_filtro");

// Etapa C: ESR: igualdade, sort, range.
db.despachos.createIndex(
  { patio: 1, carga: 1, peso_kg: -1, registrado_em: 1 },
  { name: "a1_esr" }
);
print("A1-c ESR");
printjson(db.despachos.find(baseA1).sort({ peso_kg: -1 }).limit(15).explain("executionStats"));
