// Reproduz o padrão original sem direção nem limite de profundidade.
// LIMIT 20 foi adicionado conforme a orientação operacional da prova.
MATCH (b:Transportadora {bloqueada:true})-[:CONTROLADA_POR*]-(x:Transportadora)
RETURN x.nome
LIMIT 20;
