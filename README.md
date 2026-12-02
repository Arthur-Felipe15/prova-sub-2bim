# Prova Substitutiva — Operação ViaSul

## Identificação

- Nome: **preencher**
- RA: 242507172
- Curso: Engenharia de Software — 6º semestre

## Parâmetros da prova

- `CARGA_ALVO`: Milho
- `PATIO_ALVO`: P2
- `DATA_CORTE`: 2026-06-01
- `OCORRENCIA` (latitude, longitude): -23.2910, -51.1330
- Código de autenticidade: `VS-242507172-20138-60008`
- `TRANSPORTADORA_BLOQUEADA`: T19
- `VAGAO_LOCOMOTIVA`: V0

## Organização

- `previsoes.md`: previsões registradas antes das execuções.
- `diario.md`: hipóteses, resultados observados, erros e correções.
- `viasul_gerador.js`: geração das coleções MongoDB para este RA.
- `malha_gerador.js`: geração da carga Cypher para este RA.
- `mongo/`: scripts e saídas das questões A1–B2.
- `neo4j/`: carga, consultas, diagrama e evidências das questões C1–C3.

## Ambiente

- MongoDB: banco `viasul`, coleções `despachos` e `telemetria`.
- Neo4j: carga da malha gerada para o RA 242507172.
