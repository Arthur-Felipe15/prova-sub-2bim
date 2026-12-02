// Controladoras de T19 por até três níveis e vagões com circulação
// no mesmo pátio e data que um vagão operado por T19.
MATCH (bloqueada:Transportadora {cnpj: 'T19'})-[:CONTROLADA_POR*1..3]->(investigada:Transportadora)
WHERE investigada <> bloqueada
MATCH (investigada)<-[:OPERADO_POR]-(v:Vagao)-[cv:CIRCULOU_EM]->(p:Patio)<-[cb:CIRCULOU_EM]-(vb:Vagao)-[:OPERADO_POR]->(bloqueada)
WHERE cv.data = cb.data
RETURN DISTINCT investigada.nome AS transportadora, v.codigo AS vagao,
       p.nome AS patio, cv.data AS data
ORDER BY transportadora, vagao, patio, data;
