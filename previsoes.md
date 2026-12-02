## A2 — Ocorrência geoespacial (previsão antes da execução)

- Antes do índice `2dsphere`, espero que a consulta `$near` falhe por ausência de índice geoespacial.
- Depois do índice, espero um plano geoespacial (`GEO_NEAR_2DSPHERE` ou `IXSCAN`) seguido da leitura dos documentos correspondentes, sem estágio `SORT` em memória, pois `$near` já ordena por proximidade.
- Espero até 12 resultados e exames na ordem de unidades ou dezenas de documentos/chaves para o raio de 350 metros.
