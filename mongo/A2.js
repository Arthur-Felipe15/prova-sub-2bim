const ponto = {
  type: "Point",
  coordinates: [-51.1330, -23.2910] // GeoJSON usa longitude, latitude.
};
const consultaA2 = {
  coordenada: { $near: { $geometry: ponto, $maxDistance: 350 } }
};

print("A2-ANTES DO ÍNDICE 2dsphere");
try {
  printjson(db.despachos.find(consultaA2).limit(12).toArray());
} catch (e) {
  print("Erro observado: " + e.message);
}

db.despachos.createIndex({ coordenada: "2dsphere" }, { name: "a2_coordenada_2dsphere" });
print("A2-EXPLAIN DEPOIS DO ÍNDICE");
printjson(db.despachos.find(consultaA2).limit(12).explain("executionStats"));
print("A2-12 REGISTROS MAIS PRÓXIMOS");
printjson(db.despachos.find(consultaA2).limit(12).toArray());
