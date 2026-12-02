// Ligações societárias diretas de T19. Guarde a saída como evidência real
// e inclua os nós e percentuais encontrados no diagrama C1_modelo.mmd.
MATCH (t:Transportadora {cnpj: 'T19'})-[r:CONTROLADA_POR]-(outro:Transportadora)
RETURN startNode(r).cnpj AS origem, startNode(r).nome AS nome_origem,
       r.pct AS pct, endNode(r).cnpj AS destino, endNode(r).nome AS nome_destino;
