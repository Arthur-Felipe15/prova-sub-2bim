# Diário de bordo — Prova ViaSul

## A1 — Painel dos pátios

- A1-a: o plano observado foi `SORT` sobre `COLLSCAN`. Métricas: `totalDocsExamined: 400000`, `totalKeysExamined: 0`, `nReturned: 15`, `executionTimeMillis: 753`.
- A1-b: o índice na ordem do filtro produziu `IXSCAN`, `SORT` e `FETCH`. Métricas: `totalKeysExamined: 10103`, `totalDocsExamined: 15`, `nReturned: 15`, `executionTimeMillis: 13`. A ordenação em memória permaneceu.
- A1-c: o índice ESR produziu `IXSCAN`, `FETCH` e `LIMIT`, sem estágio `SORT`. Métricas: `totalKeysExamined: 31`, `totalDocsExamined: 15`, `nReturned: 15`, `executionTimeMillis: 2`.
- A comparação observada mostra que o ESR retirou o `SORT` e reduziu a leitura de chaves neste conjunto.
- Auditoria do pré-registro: o commit chamado “previsão A1” não contém texto de previsão. Registro essa limitação sem apresentar a previsão como se tivesse sido salva antes da execução.

## A2 — Ocorrência geoespacial

- Antes do índice, `$near` falhou com `unable to find index for $geoNear query`.
- Criei o índice `2dsphere` em `coordenada`.
- O explain depois do índice mostrou `LIMIT` com `GEO_NEAR_2DSPHERE`, usando `IXSCAN` e `FETCH`; não houve estágio `SORT` separado.
- Métricas: `totalKeysExamined: 58`, `totalDocsExamined: 22`, `nReturned: 12`, `executionTimeMillis: 5`.

## A3 — Retenção TTL

- A consulta encontrou `coletado_em` do tipo string ISO; a lista inicial de índices mostrava apenas `_id_`.
- O script solicitou índice TTL com `expireAfterSeconds: 3888000`.
- **Verificação pendente:** confirmar com `db.telemetria.getIndexes()` que o índice TTL ficou criado. A aplicação precisa gravar novos valores de `coletado_em` como BSON `Date`; o tipo string não é convertido pelo índice.

## A4 — Consulta coberta de triagem

- Com `_id: 0`, o plano usou `PROJECTION_COVERED` e `IXSCAN`. Métricas: `totalKeysExamined: 16037`, `totalDocsExamined: 0`, `nReturned: 16037`, `executionTimeMillis: 24`.
- Sem `_id: 0`, o plano incluiu `FETCH`. Métricas: `totalKeysExamined: 16037`, `totalDocsExamined: 16037`, `nReturned: 16037`, `executionTimeMillis: 46`.

## B1 — Relatório gerencial por pátio

- O plano usou `IXSCAN` e `PROJECTION_COVERED` no cursor; `totalKeysExamined: 49855` e `totalDocsExamined: 0`.
- Entraram 49.855 documentos no agrupamento; cinco grupos foram formados e três retornados.
- Resultado: P2 — 10.103 despachos, peso total 481.126.766; P3 — 9.958, peso total 472.847.463; P5 — 9.927, peso total 471.073.968.

## B2 — Debug arquitetural

- O pipeline original retornou somente P5, com `peso_soma: 0` e `qtd: 20044`; o resultado não representa os três maiores pátios.
- O pipeline corrigido retornou P2 (20.159 despachos; peso total 957.478.298), P3 (20.110; 956.389.378) e P1 (20.093; 951.171.287).
- A causa principal observada no código original é o uso de `"peso_kg"` em vez de `"$peso_kg"`, além do `$limit` antes de `$sort` e do filtro de carga depois do limite.

## Parte C - Neo4j

- A carga especifica do RA foi gerada em neo4j/malha.cypher e executada no contêiner neo4j-lab.
- C1: a consulta retornou duas ligações diretas de T19: (T19)-[:CONTROLADA_POR {pct: 45}]->(T15) e (T19)-[:CONTROLADA_POR {pct: 58}]->(T5). O destino da relação é a controladora.
- C2: após o commit da previsão, a consulta seguiu CONTROLADA_POR no sentido de saída a partir de T19 e retornou quatro correspondências sem duplicatas: Transportadora 0/V7/P4/2026-11-20; Transportadora 14/V61/P2/2026-11-11; Transportadora 15/V58/P2/2026-11-03; Transportadora 5/V89/P2/2026-11-11.
- C3: ainda não executada. Executar após C1/C2 e registrar evidências antes/depois de cada trecho, mantendo LIMIT 20 no trecho ii e interrompendo após 30 segundos.