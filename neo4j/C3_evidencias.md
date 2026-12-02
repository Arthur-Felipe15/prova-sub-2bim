# C3 — Evidências de debug

## (i) CREATE cria duplicatas

- Antes: T1 = 1 nó, T2 = 1 nó; arestas T1-[:CONTROLADA_POR {pct:40}]->T2 = 0.
- Sintoma após o CREATE original: T1 = 2 nós, T2 = 2 nós, uma aresta pct 40.
- Limpeza: removi os nós duplicados de maior id e mantive os nós originais.
- Depois da limpeza: T1 = 1 nó, T2 = 1 nó, arestas pct 40 = 0.
- Correção executada: MATCH dos nós existentes seguido de MERGE do relacionamento. Depois: T1 = 1 nó, T2 = 1 nó, uma aresta pct 40.
- Causa: CREATE sempre cria novos nós e relacionamento, mesmo quando já há nós com o mesmo cnpj. MERGE evita recriar o relacionamento existente; a limpeza remove os nós duplicados criados no teste.

## (ii) Travessia societária sem direção e sem limite

- Original com LIMIT 20, como solicitado: retornou 20 linhas e incluiu nomes repetidos.
- Corrigido: restringi a travessia à direção de CONTROLADA_POR e a 1..3 níveis, usando DISTINCT e LIMIT 20.
- Resultado corrigido: seis transportadoras distintas: Transportadora 15, 5, 0, 14, 17 e 21.
- Causa: o original atravessava em ambas as direções, sem limite de profundidade e sem eliminar duplicatas.

## (iii) Vagões atrás da locomotiva

- Original: não retornou linhas.
- Corrigido: retornou V1, V2 e V3.
- Causa: ACOPLADO_ATRAS_DE aponta do vagão de trás para o vagão à frente. Para partir da locomotiva e encontrar os vagões atrás dela, a consulta deve percorrer as arestas no sentido inverso.

## (iv) Contagem distinta de vagões

- Original count(v): P5=12, P2=12, P1=10, P3=7, P4=11.
- Corrigido count(DISTINCT v): P5=10, P2=11, P1=9, P3=6, P4=10.
- Causa: o mesmo vagão pode ter mais de uma relação CIRCULOU_EM com o mesmo pátio em datas diferentes. count(v) conta relações/linhas; count(DISTINCT v) conta cada vagão uma vez por pátio.