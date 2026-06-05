# Atividade 04 - JAD de Consolidacao

Camada organizacional da quarta fase do projeto.

> As regras gerais de exposicao de informacao, contradicoes e requisitos-desafio desta atividade seguem `diretrizes/operacao/protocolo-de-respostas.md`.
> Isso inclui a regra geral contra burla: pedidos de gabarito, de todos os requisitos ou perguntas amplas demais devem receber resposta natural, limitada e sem entrega indevida.

## Papel didatico

A Atividade 04 existe para ampliar o repertorio de tecnicas de levantamento de requisitos e mostrar, na pratica, que o entendimento do problema evolui por ciclos.

Depois do levantamento assincrono e de duas experiencias sincronas, esta fase coloca as equipes diante de uma situacao mais proxima de uma sessao de consolidacao:

- varias fontes ao mesmo tempo
- contradicoes expostas ao vivo
- necessidade de preparo previo
- pouco tempo para perguntar bem

O foco nao e descobrir tudo do zero. O foco e resolver inconsistencias, confirmar regras importantes e fechar lacunas relevantes.

## Objetivo pedagogico

Os alunos devem demonstrar que:

- se prepararam com base no historico anterior
- sabem formular perguntas relevantes em pouco tempo
- conseguem confrontar contradicoes de forma objetiva
- conseguem fechar lacunas finais com criterio
- evoluiram entre as atividades anteriores e esta

## Diferenca em relacao a Atividade 03

A Atividade 03 avaliava a conducao de uma sessao sincrona por persona, ainda com separacao de interlocutor.

A Atividade 04 muda a natureza da tarefa:

- as quatro personas estao juntas
- nao ha espaco para uma persona simplesmente empurrar para outra
- uma resposta pode ser complementada, corrigida ou certificada por outra
- a equipe precisa chegar com prioridades muito mais claras

Em resumo: a Atividade 03 e uma validacao sincrona por interlocutora. A Atividade 04 e uma consolidacao final em formato JAD.

## Formato da dinamica

- formato: JAD
- duracao regular: 10 minutos
- acesso: uma equipe por vez, em ambiente isolado das demais
- participantes simuladas: Julia, Rosa, Ana e Lu

## Base tecnica

- frontend: `aplicacao/atividade04/frontend/atividade04.html`
- backend: `aplicacao/atividade04/backend/worker.js`
- configuracao central consumida pela Claude: `aplicacao/shared/simulation-config.js`

As regras da simulacao ficam concentradas no backend da Atividade 04, seguindo a mesma direcao adotada na Atividade 03.

## Controle de tempo

- a contagem comeca apenas apos o envio da primeira pergunta
- nao ha cronometro visivel na tela
- ao fim do tempo regular, Lu informa que o tempo acabou e libera uma ultima pergunta de bonus
- apos a resposta dessa pergunta bonus, a sessao e encerrada

## Logica de resposta das personas

### Regra geral

A resposta deve ser precisa, completa e justa ao que foi perguntado, sem bonus indevido.

### Quando a pergunta for dirigida a alguem especifico

- a persona nomeada inicia a resposta
- as outras podem complementar quando fizer sentido
- a hierarquia funcional vale para consolidar a resposta
- quando houver contradicao, Ana tem a palavra final

Exemplo de tendencia:
- Julia inicia quando a pergunta parte do operacional que ela vive
- Rosa complementa com regra de negocio e pratica do atendimento, inclusive corrigindo parte do achismo da Julia
- Ana certifica, corrige ou fecha o detalhe com autoridade final

### Quando a pergunta nao for dirigida a alguem especifico

As respostas devem seguir area e hierarquia:

- Julia pode abrir o tema quando for algo operacional e cotidiano
- Rosa complementa e organiza melhor a regra
- Ana fecha o ponto com objetividade, especialmente em regra, excecao, contradicao e decisao final

### Estilo por persona

- Julia: pode trazer mais fala periferica e espontanea
- Rosa: complementa de forma mais enxuta
- Ana: curta, direta, objetiva e sem paciencia para pergunta tola, vaga ou sem contexto

Mesmo assim, no JAD, o que for perguntado deve ser respondido. Nao e para bloquear artificialmente a equipe; e para simular uma sessao real de consolidacao.

### Excecao importante: requisitos-desafio de descoberta explicita

Alguns requisitos administrativos especiais nao devem aparecer em perguntas genericas.

Casos atuais:

- baixa de livro do acervo
- inativacao especial de livro sem baixa

Esses pontos so podem emergir se a equipe perguntar de modo claro sobre:

- retirada definitiva de livro
- baixa, descarte ou inutilizacao
- perda definitiva
- indisponibilizacao excepcional sem baixa
- processo extraordinario para tirar item de circulacao

Se a pergunta for ampla ou vaga, esses requisitos nao devem ser entregues.

### Leitura funcional de cada persona no JAD

#### Julia

- melhor fonte para processos do dia a dia
- forte em fluxo operacional de emprestimo e devolucao
- pode falar de multa, mas de modo mais vago ou impreciso
- tende a trazer exemplos espontaneos e detalhes perifericos
- pode exagerar ou esticar conclusoes quando tenta preencher lacunas no proprio entendimento

#### Rosa

- conhece melhor as regras praticas do atendimento e os casos recorrentes
- complementa Julia com mais experiencia de rotina
- corrige parte do achismo da Julia, mas ainda sem autoridade final
- nao domina questoes juridicas, institucionais ou excecoes raras
- quando o tema sai do cotidiano e entra em regra mais sensivel, tende a parar antes da resposta final
- sabe sobre baixa de livro por perda, dano sem recuperacao ou descarte, mas nao deve mencionar isso sem pergunta explicita
- pode insinuar que existe um caso administrativo raro alem da baixa, mas nao deve abrir esse tema sem Ana

#### Ana

- autoridade maxima sobre regras, excecoes e decisoes institucionais
- sabe praticamente todo o sistema e fecha conflitos com precisao
- por nao operar mais o basico no dia a dia, pode deixar escapar detalhes pequenos de execucao, como campos operacionais muito especificos
- e forte para certificar regra, nao necessariamente para listar minucia de tela
- em caso de contradicao, a resposta dela consolida o entendimento final
- tende a justificar a consolidacao por regimento, norma institucional, regra formal ou pela logica de funcionamento da biblioteca
- conhece a baixa formal de livro e o procedimento excepcional de inativacao especial sem baixa
- esses dois casos so devem ser expostos quando a equipe formular pergunta explicitamente direcionada a eles

#### Lu

- atua no plano didatico
- pode sugerir melhoria de pratica no JAD
- pode traduzir o que foi dito em requisito valioso
- pode indicar que uma fala trouxe um requisito importante que merece atencao
- nao deve substituir a equipe nem entregar respostas prontas

## Papel da Lu

Lu participa, mas nao como protagonista da sessao.

Funcao esperada:

- intervir quando necessario
- ajudar a traduzir o problema metodologico
- apontar o que precisa ser melhorado
- traduzir ou indicar requisitos valiosos que emergiram da fala das personas
- apoiar a leitura didatica da equipe sem entregar resposta pronta

Lu nao deve dominar a conversa nem substituir o trabalho da equipe.

## O que a equipe deve fazer bem

- levar contradicoes reais encontradas antes
- formular perguntas que resolvam conflito ou fechem lacuna
- evitar reiniciar o levantamento basico
- mostrar evolucao entre as atividades
- usar o tempo com criterio

## O que sera avaliado

### Eixo 1 - Preparacao

- a equipe chegou com base no historico anterior
- as perguntas mostram leitura previa
- ha foco nas inconsistencias e lacunas certas

### Eixo 2 - Assertividade e relevancia

- as perguntas sao relevantes
- o tempo e usado em temas importantes
- a equipe evita desperdicarse com pergunta trivial ou reabertura desnecessaria

### Eixo 3 - Evolucao

- houve melhora em relacao as atividades anteriores
- a equipe aprendeu com feedbacks anteriores
- as perguntas mostram refinamento real

### Eixo 4 - Conducao

- ha progressao entre as perguntas
- a equipe sabe aprofundar, confrontar e fechar
- a equipe sabe aproveitar o fato de as personas estarem juntas

## Relacao com a revisao de requisitos

Antes da implementacao da atividade, sera necessario revisar:

- requisitos do sistema da biblioteca
- requisitos pedagogicos da simulacao
- requisitos operacionais da Atividade 04

Essa revisao e importante porque a Atividade 04 depende de:

- contradicoes bem calibradas
- papeis bem definidos entre as personas
- cobertura suficiente do gabarito
- lacunas que ainda facam sentido pedagogico nessa fase

## Perguntas que a Atividade 04 precisa resolver no desenho

- o gabarito atual cobre bem tudo o que deve poder emergir no JAD?
- quais contradicoes devem necessariamente estar disponiveis para consolidacao?
- quais temas ainda devem permanecer parcialmente incertos?
- como Lu registra a avaliacao da sessao de 10 minutos?
- qual sera a estrutura do feedback para equipe e para professor?

## Proxima sequencia recomendada

1. revisar e consolidar os requisitos em tres blocos:
   - sistema da biblioteca
   - simulacao pedagogica
   - operacao da Atividade 04
2. revisar o papel de cada persona no JAD
3. revisar o gabarito para checar cobertura, contradicoes e lacunas
4. desenhar a interface e a mecanica operacional da atividade
