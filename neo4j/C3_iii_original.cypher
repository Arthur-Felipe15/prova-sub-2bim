// Código original: percorre no sentido contrário ao objetivo.
MATCH (loc:Vagao {codigo:'V0'})-[:ACOPLADO_ATRAS_DE*1..3]->(x:Vagao)
RETURN x.codigo;
