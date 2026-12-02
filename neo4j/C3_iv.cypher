MATCH (v:Vagao)-[:CIRCULOU_EM]->(p:Patio)
WHERE v.carga = 'Combustivel'
RETURN p.nome AS patio, count(DISTINCT v) AS vagoes_distintos;
