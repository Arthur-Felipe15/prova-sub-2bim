// A aresta aponta do vagão de trás para o vagão à frente.
MATCH (loc:Vagao {codigo:'V0'})<-[:ACOPLADO_ATRAS_DE*1..3]-(x:Vagao)
RETURN DISTINCT x.codigo AS codigo;
