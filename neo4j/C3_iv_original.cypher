// Código original: conta linhas de circulação, não vagões distintos.
MATCH (v:Vagao)-[:CIRCULOU_EM]->(p:Patio)
WHERE v.carga = 'Combustivel'
RETURN p.nome, count(v);
