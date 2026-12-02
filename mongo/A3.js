// Verifique o tipo BSON gravado pelo gerador.
print("Exemplo de coletado_em do tipo string:");
printjson(db.telemetria.findOne({ coletado_em: { $type: "string" } }));

print("Índices atuais em telemetria:");
printjson(db.telemetria.getIndexes());

// TTL expira documentos apenas quando o campo indexado contém BSON Date.
// Em aplicação, grave new Date() ou a data recebida convertida para Date.
db.telemetria.createIndex(
  { coletado_em: 1 },
  { name: "ttl_coletado_em_45_dias", expireAfterSeconds: 3888000 }
);
