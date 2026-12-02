# Prova Substitutiva — Operação ViaSul

## Identificação

- Nome: Arthur Felipe Camargo Costa vitoria
- RA: 242507172
- Curso: Engenharia de Software — 6º semestre

## Parâmetros da prova

- CARGA_ALVO: Milho
- PATIO_ALVO: P2
- DATA_CORTE: 2026-06-01
- OCORRENCIA (latitude, longitude): -23.2910, -51.1330
- Código de autenticidade: VS-242507172-20138-60008
- TRANSPORTADORA_BLOQUEADA: T19
- VAGAO_LOCOMOTIVA: V0

## Conteúdo do repositório

- previsoes.md: previsões registradas antes das execuções e observações retrospectivas identificadas como tais
- diario.md: hipóteses, resultados observados, erros e correções
- viasul_gerador.js: gerador do banco MongoDB específico deste RA
- malha_gerador.js: gerador da malha Cypher específica deste RA
- mongo/: consultas, pipelines e evidências das questões A1 a B2
- neo4j/: carga, consultas, diagrama e evidências das questões C1 a C3

## Bancos

- MongoDB: banco viasul, coleções despachos e telemetria
- Neo4j: contêiner neo4j-lab com a malha gerada para este RA