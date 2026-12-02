## A2 - Registro retrospectivo (nao comprova pre-registro)

Esta previsao foi versionada junto com as evidencias de A2, nao em um commit anterior a execucao.

- Antes do índice `2dsphere`, espero que a consulta `$near` falhe por ausência de índice geoespacial.
- Depois do índice, espero um plano geoespacial (`GEO_NEAR_2DSPHERE` ou `IXSCAN`) seguido da leitura dos documentos correspondentes, sem estágio `SORT` em memória, pois `$near` já ordena por proximidade.
- Espero até 12 resultados e exames na ordem de unidades ou dezenas de documentos/chaves para o raio de 350 metros.

## A3 — Retenção automática TTL (previsão antes da execução)

- Espero encontrar `coletado_em` armazenado como `string` ISO, em vez de BSON `Date`.
- Minha hipótese é que o TTL não expira esses registros porque o campo precisa conter valores BSON `Date` para a expiração automática.
- Espero que o índice TTL de 3.888.000 segundos seja aplicável a eventos novos gravados como BSON `Date`; não espero que converta os registros antigos em string.

## A4 — Consulta coberta de triagem (previsão antes da execução)

- Com `{ _id: 0, vagao: 1 }` e o índice `{ operacao: 1, patio: 1, vagao: 1 }`, espero que o plano seja coberto (`IXSCAN`/`PROJECTION_COVERED`), com `totalDocsExamined: 0`, sem `SORT` e cerca de 16 mil resultados/chaves.
- Sem `_id: 0`, espero que `_id` seja incluído implicitamente e provoque `FETCH`, com documentos examinados na ordem da quantidade retornada; não espero `SORT`.

## B1 — Relatório gerencial por pátio (previsão antes da execução)

- Espero que o índice `{ carga: 1, registrado_em: 1, patio: 1, peso_kg: 1 }` permita `IXSCAN` no `$match`, possivelmente seguido de `FETCH`.
- Estimo cerca de 49 mil a 51 mil documentos e chaves examinados/encaminhados ao `$group`, pois o filtro seleciona Milho a partir de 2026-06-01.
- Espero um `$sort` em memória após o agrupamento, sobre apenas cinco grupos, e três documentos no resultado final.

## B2 — Debug arquitetural (previsão antes da execução)

- No pipeline original, espero `COLLSCAN` sobre aproximadamente 400 mil documentos e nenhum uso útil de índice, pois o `$match` vem depois do `$limit`. O agrupamento deve criar até 20 grupos; o `$sort` em memória ocorrerá depois do limite e ordenará no máximo três grupos. Espero peso_soma igual a zero, porque `$sum: "peso_kg"` usa string literal, e de zero a três linhas finais após o filtro tardio.
- No pipeline corrigido, espero que `$match` por carga use o índice de B1 iniciado por `carga` (se ele já tiver sido criado); nesse caso, estimo cerca de 100 mil chaves/documentos correspondentes a Milho. Sem esse índice, espero `COLLSCAN` de aproximadamente 400 mil documentos. Espero cinco grupos antes do `$sort` em memória e três linhas finais.
## A1 — Registro retrospectivo (não é pré-registro)

Este registro foi acrescentado depois da execução, pois o commit inicial chamado “previsão A1” não continha texto. Portanto, não comprova uma previsão feita antes de rodar A1.

- A1-a: resultado observado: `COLLSCAN` e `SORT`, 400.000 documentos examinados, 0 chaves, 15 retornados.
- A1-b: resultado observado: `IXSCAN`, `SORT` e `FETCH`, 10.103 chaves, 15 documentos examinados, 15 retornados.
- A1-c: resultado observado: `IXSCAN`, `FETCH` e `LIMIT`, sem `SORT`, 31 chaves, 15 documentos examinados, 15 retornados.
- A1-d: o índice ESR eliminou a ordenação em memória e examinou menos chaves neste conjunto.


## C2 - Investigacao societaria e operacional (previsao antes da execucao)

- CONTROLADA_POR aponta da empresa controlada para sua controladora; espero seguir as arestas de saida a partir de T19, por ate tres niveis.
- C1 encontrou T15 e T5 como ligacoes diretas de T19; espero investigar essas empresas e eventuais controladoras indiretas.
- Pelo cruzamento de empresas, vagoes, patios e datas, espero poucas correspondencias, na ordem de unidades, sem duplicatas.