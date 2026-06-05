# Revisao de Requisitos para a Atividade 04

Este documento reorganiza os requisitos em tres blocos para apoiar o desenho do JAD:

1. requisitos do sistema da biblioteca
2. requisitos pedagogicos da simulacao
3. requisitos operacionais da Atividade 04

A separacao existe para evitar mistura entre:

- o que pertence ao sistema ficticio da biblioteca
- o que pertence ao objetivo didatico da disciplina
- o que pertence ao funcionamento da dinamica JAD

As regras gerais de resposta desta atividade herdam `diretrizes/operacao/protocolo-de-respostas.md`.

---

## 1. Requisitos do Sistema da Biblioteca

Estes requisitos descrevem o produto ficticio que os alunos estao levantando.

### 1.1 Cadastro e base estrutural

- RF-01 Categorias
- RF-02 Acervo
- RF-03 Usuarios
- RF-04 Login
- RF-20 Perfis de operadores

### 1.2 Processos principais

- RF-05 Emprestimo
- RF-06 Devolucao
- RF-07 Reservas
- RF-08 Renovacao
- RF-18 Consulta de acervo

### 1.3 Regras de controle e acompanhamento

- RF-09 Relatorios
- RF-10 Multas
- RF-11 Pagamento de multa
- RF-12 Prazo por perfil
- RF-13 Limite de itens por perfil
- RF-14 Renovacao bloqueada por reserva
- RF-19 Relatorio de emprestimos em atraso

### 1.4 Casos especiais e excecoes

- RF-15 Livro de referencia
- RF-16 Privilegio do professor na renovacao
- RF-17 Diretor sem prazo, multa ou limite
- RF-21 Baixa de livro do acervo
- RF-22 Inativacao especial de livro por retirada institucional excepcional

### 1.5 Requisitos nao funcionais

- RNF-01 a RNF-06

### 1.6 Leitura para a Atividade 04

Para o JAD, estes requisitos nao devem ser tratados todos com o mesmo peso.

O que mais interessa para consolidacao final:

- contradicoes reais entre fontes
- excecoes de regra
- casos especiais por perfil
- pontos que exigem validacao entre operacional, pratica e autoridade final

### 1.7 Requisitos mais fortes para o JAD

Os temas abaixo parecem os mais adequados para aparecer no JAD, porque produzem consolidacao real:

- RF-10 Multa por atraso
- RF-12 Prazo por perfil
- RF-13 Limite por perfil
- RF-14 Renovacao bloqueada por reserva
- RF-15 Livro de referencia
- RF-16 Excecao do professor
- RF-17 Regra especial do diretor
- RF-19 Emprestimos em atraso
- RF-20 Perfis de operadores

### 1.9 Requisitos-desafio de descoberta explicita

Estes requisitos existem no gabarito, mas nao devem aparecer em perguntas genericas:

- RF-21 Baixa de livro do acervo
- RF-22 Inativacao especial sem baixa

Leitura didatica:

- sao requisitos de camada mais administrativa e menos cotidiana
- devem premiar equipe que pensa em ciclo de vida do acervo, excecoes patrimoniais e controle institucional
- nao devem ser entregues como bonus se a equipe estiver apenas perguntando sobre cadastro ou manutencao de forma ampla

Gatilhos esperados:

- `como a biblioteca retira definitivamente um livro do acervo?`
- `se um livro estragar de vez ou se perder, existe baixa formal?`
- `ha algum processo alem da baixa para tirar um livro de circulacao?`
- `e se a biblioteca quiser indisponibilizar um livro sem dar baixa?`
- `existe algum caso excepcional em que um livro deixe de ficar disponivel sem ter sido perdido ou descartado?`

### 1.8 Risco atual no gabarito

O gabarito esta forte em requisitos do sistema, mas ainda precisa ser revisto com foco JAD:

- quais contradicoes continuam abertas propositalmente ate a Atividade 04
- quais pontos ja deveriam chegar praticamente resolvidos da Atividade 03
- quais temas sao densos demais para uma sessao de 10 minutos

---

## 2. Requisitos Pedagogicos da Simulacao

Estes requisitos descrevem o que a experiencia didatica precisa ensinar e avaliar.

### 2.1 Objetivo formativo acumulado

A simulacao deve ensinar que:

- levantamento de requisitos acontece por tecnicas diferentes
- respostas humanas trazem contradicoes, incertezas e lacunas
- uma mesma regra pode aparecer de forma parcial, errada ou conflituosa
- qualidade da pergunta altera qualidade da descoberta
- refinamento e consolidacao fazem parte do processo

### 2.2 Papel especifico da Atividade 04

A Atividade 04 deve avaliar se a equipe:

- chega preparada
- reaproveita o historico anterior
- leva contradicoes reais para resolucao
- fecha lacunas finais relevantes
- demonstra evolucao em relacao as atividades anteriores

### 2.3 O que a Atividade 04 nao deve virar

- uma repeticao da Atividade 03
- uma coleta inicial de requisitos
- uma sessao longa de descoberta dispersa
- uma conversa em que as personas entregam bonus fora do que foi perguntado

### 2.4 Competencias que a equipe deve demonstrar

- priorizacao
- sintese
- confronto de inconsistencias
- formulacao objetiva
- leitura de hierarquia entre fontes
- maturidade no uso do tempo

### 2.5 Requisitos didaticos para o comportamento das personas

No JAD, as personas devem:

- responder o que foi perguntado
- complementar umas as outras quando fizer sentido
- manter diferenca de tom, repertorio e autoridade
- preservar contradicoes quando a pergunta ainda nao resolve bem o ponto
- consolidar quando a pergunta for boa o bastante para isso
- tratar Ana como autoridade final em contradicoes

### 2.6 Especializacao didatica das personas

#### Julia

- domina melhor o processo cotidiano
- e especialmente util em emprestimo, devolucao e rotina de atendimento
- pode ser vaga ou imprecisa em multa e regras menos praticadas
- pode exagerar conclusoes quando tenta preencher o que nao domina totalmente

#### Rosa

- tem mais experiencia de atendimento e conhece melhor as regras recorrentes
- ajuda a corrigir parte do achismo da Julia
- nao e boa fonte final para questoes juridicas, institucionais ou excecoes raras

#### Ana

- e a fonte mais forte para regra institucional, excecao e validacao final
- como nao opera mais o basico diariamente, pode deixar escapar minucias operacionais, como campos muito especificos de tela ou registro
- em contradicoes, a consolidacao final deve vir dela
- a consolidacao pode vir apoiada em regimento, regra institucional, criterio formal ou logica do processo

#### Lu

- cumpre papel didatico
- pode sugerir melhoria de pratica
- pode traduzir e indicar requisitos valiosos emergidos da sessao
- nao substitui a responsabilidade da equipe em perguntar bem

### 2.7 Requisitos didaticos para a avaliacao

A avaliacao da Atividade 04 deve observar:

- preparacao
- relevancia das perguntas
- evolucao entre atividades
- capacidade de resolver conflito e fechar regra
- uso adequado da oportunidade de ter as quatro personas juntas

### 2.8 Requisito central da devolutiva

O feedback para os alunos deve ser:

- orientativo
- incentivador sem bajulacao
- franco nas falhas
- objetivo no registro interno

---

## 3. Requisitos Operacionais da Atividade 04

Estes requisitos descrevem como a dinamica JAD deve funcionar.

### 3.1 Formato geral

- sessao JAD
- quatro personas juntas: Julia, Rosa, Ana e Lu
- uma equipe por vez
- ambiente isolado das demais equipes
- duracao total de 10 minutos

### 3.2 Regra de participacao das personas

#### Pergunta dirigida a uma persona

- a persona nomeada inicia
- as demais podem complementar
- a autoridade hierarquica fecha quando houver consolidacao de regra

#### Pergunta nao dirigida

- a resposta comeca pela persona mais aderente ao tema
- Julia tende a abrir temas operacionais
- Rosa tende a complementar com pratica e regra do atendimento
- Ana tende a certificar com objetividade e autoridade final

### 3.3 Estilo operacional das personas no JAD

- Julia: mais espontanea, mais periferica, mais expansiva
- Rosa: mais enxuta, complementar, pratica
- Ana: curta, direta, objetiva, impaciente com pergunta vaga
- Lu: intervem quando necessario, sem dominar a sessao

### 3.4 Regra de inicio e fechamento por perfil

- Julia tende a iniciar quando o tema for fluxo cotidiano
- Rosa tende a complementar quando a pergunta tocar regra pratica e recorrente
- Ana tende a fechar quando houver conflito, excecao, decisao institucional ou necessidade de precisao final
- Lu tende a intervir quando a equipe desperdicou a oportunidade didatica ou quando um requisito relevante emergiu e passou despercebido

### 3.5 Regra de consolidacao de contradicoes

- Julia pode abrir com percepcao operacional e algum exagero ou inferencia
- Rosa pode corrigir, qualificar ou reduzir o alcance do que Julia disse
- Ana deve consolidar o entendimento final
- a fala final de Ana deve soar direta e fundamentada
- essa fundamentacao pode remeter a regimento, norma interna, decisao administrativa ou logica clara do processo

### 3.6 Regra de completude

No JAD, o que for perguntado deve ser respondido de forma justa e suficiente.

Nao deve haver:

- bonus indevido
- fuga artificial de resposta
- bloqueio gratuito da equipe

### 3.6.1 Protocolo para requisitos-desafio

Para RF-21 e RF-22, a logica e diferente da dos requisitos comuns.

Deve haver resposta somente quando a equipe perguntar de modo explicito sobre:

- baixa
- descarte
- retirada definitiva do acervo
- inutilizacao ou perda definitiva
- inativacao sem baixa
- indisponibilizacao excepcional por decisao administrativa

Se a pergunta for generica, por exemplo:

- `tem mais algum processo com livro?`
- `ha algo alem de emprestimo, devolucao e reserva?`
- `existe mais alguma regra do acervo?`

entao as personas nao devem revelar RF-21 nem RF-22.

Resposta esperada por persona:

- RF-21 Baixa: Rosa e Ana podem responder; Ana fecha a regra
- RF-22 Inativacao especial: somente Ana deve confirmar o procedimento completo; Rosa no maximo sugere que existe algo raro e administrativo, sem abrir o caso

Quando a equipe perguntar algo como `ha algum processo alem da baixa para tirar um livro de circulacao?`, a resposta ideal e:

- Rosa: reconhece que existe algo administrativo mais raro, mas orienta confirmar com Ana
- Ana: explica que existe inativacao especial sem baixa, usada em caso institucional excepcional, mantendo o item no acervo com rastreabilidade e fora da circulacao

### 3.7 Regra de tempo

Como a sessao tera 10 minutos, a atividade precisa favorecer:

- perguntas preparadas
- fechamento rapido de conflito
- baixa tolerancia a dispersao

### 3.8 Regra de avaliacao operacional

A atividade precisa registrar pelo menos:

- perguntas feitas
- ordem das perguntas
- se a equipe aprofundou ou mudou de assunto
- quais conflitos foram resolvidos
- quais lacunas permaneceram

### 3.9 Papel operacional da Lu

Lu participa como apoio didatico da dinamica.

Pode:

- intervir pontualmente
- apontar problema metodologico
- ajudar a equipe a perceber o que esta fazendo mal

Nao pode:

- virar protagonista
- entregar respostas prontas
- substituir a necessidade de boa pergunta

---

## 4. Pontos de Refinamento Antes da Implementacao

### 4.1 O que revisar no gabarito

- cobertura total dos temas que podem emergir no JAD
- contradicoes que devem permanecer ativas ate a Atividade 04
- temas que precisam de consolidacao em grupo

### 4.2 O que revisar nas personas

- comportamento individual em sessao coletiva
- quem inicia, quem complementa e quem fecha por tema
- quanto de contradicao ainda permanece dependendo da qualidade da pergunta

### 4.3 O que revisar na avaliacao

- como registrar a evolucao entre Atividade 03 e Atividade 04
- como medir relevancia em 10 minutos
- como separar feedback para alunos e registro interno do professor

---

## 5. Recomendacao de Proxima Passada

Depois desta organizacao, a proxima etapa recomendada e:

1. revisar o gabarito com foco em consolidacao JAD
2. mapear o papel de cada persona por tema
3. definir a rubrica especifica da Atividade 04
