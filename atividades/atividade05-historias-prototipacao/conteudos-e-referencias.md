# Conteudos de Estudo e Referencias

> Esta selecao prioriza referencias ja coerentes com a disciplina e complementa com materiais classicos e didaticos para historias de usuario, prototipacao e validacao.

---

## Eixo 1 - Engenharia de Requisitos e traducao do levantamento

Cada tecnica de levantamento revela um tipo diferente de informacao: questionarios captam percepcao geral, entrevistas individuais aprofundam casos especificos, e o JAD expoe contradicoes em tempo real entre fontes distintas. O que as equipes levantaram nas atividades anteriores nao e requisito ainda — e materia-prima. Transformar essa materia-prima em requisito comunicavel exige identificar o que foi confirmado, o que permanece impreciso e o que ainda precisa de validacao. Contradicoes e lacunas nao sao falhas do processo: sao sinais de que o levantamento tocou em pontos sensiveis que o documento precisa tratar com cuidado.

### Referencias principais da disciplina

**PRESSMAN, Roger S.**
*Engenharia de Software: Uma Abordagem Profissional.*
8. ed. Porto Alegre: McGraw-Hill, 2016.

Uso nesta atividade:

- revisar a logica de elicitacao e analise de requisitos
- retomar a ideia de que requisitos precisam ser descobertos, refinados e validados

**SOMMERVILLE, Ian.**
*Engenharia de Software.*
10. ed. Sao Paulo: Pearson, 2019.

Uso nesta atividade:

- reforcar a diferenca entre entendimento inicial, especificacao e validacao
- observar a importancia de consistencia, completude relativa e negociacao de requisitos

**DENNIS, Alan; WIXOM, Barbara H.; ROTH, Roberta M.**
*Analise e Design de Sistemas.*
5. ed. Rio de Janeiro: LTC, 2014.

Uso nesta atividade:

- apoiar a passagem do levantamento para artefatos de analise
- observar a relacao entre requisitos, interacao com usuario e representacao da solucao

---

## Eixo 2 - Historias de usuario

A historia de usuario e um instrumento de comunicacao, nao uma formula de preenchimento. Ela deve condensar, em linguagem simples, quem precisa de algo, o que precisa e por que isso tem valor — de forma que oriente decisao, prototipacao e validacao sem depender de paginas de explicacao adicional. O erro mais comum nesta fase e confundir historia curta com historia vaga: uma historia enxuta e precisa porque captura o essencial do entendimento; uma historia vaga e curta porque evitou o trabalho de pensar. A diferenca aparece no criterio de aceite: se a equipe nao consegue escrever quando a historia esta pronta, provavelmente ainda nao sabe o que ela significa.

### Referencia complementar principal

**COHN, Mike.**
*User Stories Applied: For Agile Software Development.*
Boston: Addison-Wesley, 2004.

Uso nesta atividade:

- compreender a funcao da historia de usuario como lembrete estruturado de conversa, necessidade e valor
- evitar transformar historia em pseudo-especificacao longa ou em frase vazia

### Leitura didatica esperada

Nesta disciplina, a historia de usuario nao e formula decorativa nem entregavel por si so. Ela tem valor quando demonstra que a equipe transformou o que levantou em entendimento compartilhado, especifico o suficiente para guiar uma tela, um fluxo ou uma decisao de implementacao. Uma historia que nao passa nesse teste precisa ser reescrita, nao apenas formatada.

---

## Eixo 3 - Prototipacao

### O que estudar

- prototipo como instrumento de exploracao e validacao
- diferenca entre prototipo para pensar e prototipo para embelezar
- como a representacao visual revela lacunas de entendimento

### Referencias principais e complementares

**PRESSMAN, Roger S.**
*Engenharia de Software: Uma Abordagem Profissional.*
8. ed. Porto Alegre: McGraw-Hill, 2016.

Uso nesta atividade:

- retomar prototipacao como tecnica complementar de levantamento e refinamento

**SNYDER, Carolyn.**
*Paper Prototyping: The Fast and Easy Way to Design and Refine User Interfaces.*
San Francisco: Morgan Kaufmann, 2003.

Uso nesta atividade:

- reforcar a ideia de prototipo rapido, iterativo e voltado a descoberta
- evitar dependencia de acabamento prematuro

**KRUG, Steve.**
*Dont Make Me Think, Revisited: A Common Sense Approach to Web Usability.*
3. ed. Berkeley: New Riders, 2014.

Uso nesta atividade:

- lembrar que interface precisa comunicar acao, fluxo e expectativa de forma clara
- observar se a representacao criada facilita entendimento e decisao

---

## Eixo 4 - Validacao e criterio de aceite

### O que estudar

- como transformar entendimento em expectativa verificavel
- como escrever cenarios simples de aceite
- como validar se historia e prototipo continuam fieis ao levantamento

### Referencias principais da disciplina

**SOMMERVILLE, Ian.**
*Engenharia de Software.*
10. ed. Sao Paulo: Pearson, 2019.

Uso nesta atividade:

- apoiar a ideia de validacao como parte do trabalho de requisitos, e nao apenas como etapa tardia

**DENNIS, Alan; WIXOM, Barbara H.; ROTH, Roberta M.**
*Analise e Design de Sistemas.*
5. ed. Rio de Janeiro: LTC, 2014.

Uso nesta atividade:

- reforcar o encadeamento entre necessidade, regra, fluxo e verificacao

### Referencia complementar

**COHN, Mike.**
*User Stories Applied: For Agile Software Development.*
Boston: Addison-Wesley, 2004.

Uso nesta atividade:

- relacionar historia de usuario com criterio de aceite e conversa de validacao

---

## Eixo 5 - Ponte com a modelagem posterior

### O que estudar

- como o entendimento levantado impacta modelagem futura
- por que historia e prototipo mal calibrados contaminam o documento posterior
- como manter coerencia entre narrativa funcional e representacao

### Referencia de apoio

**GUEDES, Gilleanes T. A.**
*UML 2 - Uma Abordagem Pratica.*
3. ed. Sao Paulo: Novatec, 2018.

Uso nesta atividade:

- perceber que a qualidade da traducao inicial influencia diretamente o que vira caso de uso, fluxo e modelagem depois

---

## Sequencia recomendada de estudo

Se o tempo for curto, priorizar nesta ordem:

1. historico do proprio levantamento da equipe
2. Pressman, para retomar elicitacao, analise e prototipacao
3. Sommerville, para validacao e qualidade de requisitos
4. Dennis, Wixom e Roth, para traducao em artefatos de analise
5. Cohn, para escrita de historias e criterio de aceite
6. Snyder e Krug, para prototipacao e clareza de interface
7. Guedes, para ponte com a modelagem posterior

---

## Fechamento didatico

Nesta atividade, as referencias nao entram como ornamentacao bibliografica.

Elas ajudam a sustentar uma ideia central da disciplina:

- levantamento sem traducao clara gera artefato fraco
- historia sem validacao gera falsa seguranca
- prototipo sem lastro no levantamento gera desenho bonito e entendimento pobre
- documento final so faz sentido depois que a equipe demonstrar que consegue formular, representar, validar e revisar com criterio
