// Use LIMIT 20 ao reproduzir o sintoma; interrompa se exceder 30 segundos.
MATCH (b:Transportadora {bloqueada:true})-[:CONTROLADA_POR*1..3]->(x:Transportadora)
RETURN DISTINCT x.nome AS transportadora
LIMIT 20;
