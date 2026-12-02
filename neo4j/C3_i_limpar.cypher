// Remove the duplicate T1/T2 nodes created by CREATE while keeping the
// original node with the lower internal id.
MATCH (t:Transportadora)
WHERE t.cnpj IN ['T1', 'T2']
WITH t.cnpj AS cnpj, t
ORDER BY id(t)
WITH cnpj, collect(t) AS nodes
WHERE size(nodes) > 1
UNWIND tail(nodes) AS duplicate
DETACH DELETE duplicate;