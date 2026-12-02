MATCH (t:Transportadora)
WHERE t.cnpj IN ['T1', 'T2']
RETURN t.cnpj AS cnpj, count(t) AS quantidade_nos
ORDER BY cnpj;

MATCH (a:Transportadora {cnpj:'T1'})-[r:CONTROLADA_POR {pct:40}]->(b:Transportadora {cnpj:'T2'})
RETURN count(r) AS quantidade_arestas_pct40;
