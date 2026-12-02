// Execute após registrar a evidência anterior. Esta instrução cria duplicata.
CREATE (a:Transportadora {cnpj:'T1'})-[:CONTROLADA_POR {pct:40}]->(b:Transportadora {cnpj:'T2'});
