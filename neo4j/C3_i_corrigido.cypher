// Idempotente quanto ao par de nós e ao tipo de relacionamento.
MATCH (a:Transportadora {cnpj:'T1'}), (b:Transportadora {cnpj:'T2'})
MERGE (a)-[r:CONTROLADA_POR]->(b)
ON CREATE SET r.pct = 40;
