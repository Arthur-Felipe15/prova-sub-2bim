## A2 — Ocorrência geoespacial (previsão antes da execução)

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
