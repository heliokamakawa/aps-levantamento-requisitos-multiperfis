# Orientação de Correção — Como escrever cada parte da história com precisão

> Este documento usa exemplos reais das entregas parciais para mostrar exatamente o que melhorar em cada elemento da história de usuário. O foco é o processo de escrita, não a nota — o objetivo é calibrar o entendimento antes da próxima entrega.

---

## Parte 1 — O "Como": definindo o ator com precisão

### O que é

O ator é a pessoa que executa a ação no sistema. Não é qualquer pessoa — é a pessoa certa para aquele fluxo específico.

### Regra prática

Pergunte: quem realmente faz isso no dia a dia da biblioteca?

Se a resposta for "a atendente", use "atendente". Se for "o aluno", use "aluno". Se depender do perfil, crie histórias separadas para cada perfil.

---

### Exemplos de entregas

**Problema: nome híbrido ou confuso**

```
Como usuário bibliotecária       ← misturou "usuário" com "bibliotecária"
```

Qual é o papel real? Quem faz o cadastro na FIP? A atendente, a bibliotecária chefe?

```
Como atendente da biblioteca     ← ator específico e real
Como bibliotecária chefe         ← se for ela que tem essa permissão
```

---

**Problema: condição no lugar de papel**

```
Como usuário com multa em atraso ← "com multa em atraso" é um estado, não um papel
```

O ator é quem usa o sistema, não o estado em que está. O estado vai no "Dado que".

```
Como aluno                       ← o papel
```

E no cenário:

```
Dado que o aluno possui multa pendente
```

---

**Problema: ator genérico para uma ação específica**

```
Como administrador do sistema    ← quem é o administrador? Quem registra dano na FIP?
```

No contexto da FIP, dano é registrado por quem recebe o livro na devolução — a atendente.

```
Como atendente da biblioteca     ← quem realmente faz isso
```

---

**Problema: um ator quando o fluxo exige vários**

```
Como Aluno da Instituição        ← e o funcionário, o professor, o diretor?
```

Empréstimo tem regras diferentes por perfil. Não dá para cobrir tudo com um ator só.

Opções:

```
Como aluno            (2 livros, 7 dias)
Como funcionário      (3 livros, 10 dias)
Como professor        (5 livros, 15 dias)
Como diretor          (sem limite, sem prazo)
```

Ou: escreva a história do fluxo geral com o perfil mais comum e adicione cenários por perfil. Mas se as regras mudam muito, separe em histórias distintas.

---

## Parte 2 — O "Quero": definindo a ação com precisão

### O que é

O "Quero" descreve uma ação funcional do sistema — algo que o sistema deve permitir fazer. Uma única ação, específica o suficiente para guiar um protótipo.

### Regra prática

Complete a frase: "preciso que o sistema permita que eu ___".

Se a resposta for vaga, o "Quero" está fraco. Se a resposta trouxer duas ações distintas, está misturado.

---

### Exemplos de entregas

**Problema: processo virou objetivo**

```
Quero realizar o empréstimo de um exemplar para um usuário que não tenha penalidades
```

"Realizar o empréstimo" não é um objetivo — é o processo. O objetivo é o que acontece depois.

```
Quero registrar a saída de um exemplar e informar a data de devolução ao usuário
```

Agora o "Quero" diz o que o sistema faz e qual é o resultado relevante.

---

**Problema: ação genérica que não orienta**

```
Quero realizar uma consulta       ← consulta de quê? para quê?
Quero realizar uma consulta de reservas   ← idem
```

Esse "Quero" não permite imaginar uma tela. O que aparece? O que o usuário informa? O que o sistema devolve?

```
Quero verificar a disponibilidade de um livro e solicitar seu empréstimo
Quero registrar uma reserva para um livro que está emprestado
```

Agora é possível imaginar o que precisa aparecer na tela.

---

**Problema: condição no "Quero"**

```
Quero realizar o empréstimo de um exemplar para um usuário que não tenha penalidades
```

"Que não tenha penalidades" é uma regra — vai no "Dado que" do cenário, não no "Quero".

```
Quero registrar o empréstimo de um exemplar
```

E no cenário:

```
Dado que o usuário está com cadastro regular e sem pendências
```

---

## Parte 3 — O "Para": definindo o valor com precisão

### O que é

O "Para" declara o benefício real da ação para o ator — não outra funcionalidade, não uma repetição do "Quero", não algo vago.

### Regra prática

Complete a frase: "isso resolve um problema real para mim porque ___".

Se a resposta for a próxima etapa do processo, o "Para" está errado. Se for igual ao "Quero" com outras palavras, está repetindo. Se for algo que qualquer funcionalidade poderia dizer, está vago.

---

### Exemplos de entregas

**Problema: lista de funcionalidades no lugar de valor**

```
Para registrar o aluno no sistema e gerenciar empréstimo, reserva, devolução, etc dele
```

Isso lista o que o sistema vai permitir — não diz por que o cadastro tem valor para a bibliotecária.

```
Para que o aluno passe a ter acesso aos serviços da biblioteca
```

Agora o "Para" responde: qual problema isso resolve para quem cadastra?

---

**Problema: próxima etapa no lugar de valor**

```
Como aluno, quero consultar um livro, para realizar um empréstimo
```

"Para realizar um empréstimo" é o próximo passo, não o benefício. O benefício é o que o empréstimo entrega.

```
Para ter acesso ao exemplar que preciso e saber quando devolvê-lo
```

---

**Problema: valor que qualquer coisa poderia ter**

```
Para regularizar minha situação remotamente e ser desbloqueado de imediato
```

A segunda parte está boa. A primeira ("regularizar minha situação") é vaga — qualquer coisa poderia "regularizar a situação".

```
Para quitar minha multa e voltar a usar os serviços da biblioteca
```

---

## Parte 4 — Cenários: completando a história

Uma história sem cenários descreve intenção. Os cenários descrevem comportamento.

A diferença: a história diz o que o ator quer. Os cenários dizem o que o sistema faz em cada situação possível.

---

### Estrutura mínima de cenários

```
Dado que [contexto — o que precisa ser verdade antes da ação]
Quando  [a ação do ator]
Então   [o que o sistema faz em resposta]
```

Uma história precisa de pelo menos:

- 1 cenário de fluxo principal (quando tudo funciona)
- 1 cenário alternativo (quando algo bloqueia ou muda o resultado)

---

### Exemplo de história sem cenários → com cenários

**Sem cenários (entregue por Gabriel):**

```
Como aluno/professor
Quero ver quais livros preciso devolver em quais dias
Para organizar os horários e ver se preciso estender o tempo de empréstimo
```

Essa história diz o que o aluno quer, mas não diz o que o sistema deve fazer.

**Com cenários:**

```
Como aluno
Quero consultar meus empréstimos ativos e suas datas de devolução
Para planejar a devolução ou solicitar renovação a tempo

Dado que o aluno possui empréstimos ativos
Quando ele acessar sua área de empréstimos
Então o sistema deve listar os títulos, exemplares e as respectivas datas de devolução

Dado que o aluno não possui nenhum empréstimo ativo
Quando ele acessar sua área de empréstimos
Então o sistema deve informar que não há empréstimos em aberto

Dado que um dos empréstimos está próximo do vencimento
Quando o aluno visualizar a lista
Então o sistema deve destacar visualmente os títulos com prazo próximo
```

Agora outra pessoa consegue imaginar o que a tela precisa mostrar — sem precisar perguntar nada.

---

## Parte 5 — Da história ao protótipo

Uma história bem escrita já responde a maioria das perguntas do protótipo. Cada elemento da história mapeia diretamente para uma decisão de tela.

---

### Mapeamento

| Elemento da história | O que define no protótipo |
|---|---|
| "Como [ator]" | Quem vê esta tela? Quais ações estão disponíveis? |
| "Quero [ação]" | Qual é o fluxo principal? O que o botão principal faz? |
| "Para [valor]" | O que a tela precisa mostrar para confirmar que o valor foi entregue? |
| "Dado que [contexto]" | Em que estado a tela está antes da ação? O que já está preenchido? |
| "Quando [ação]" | O que o usuário faz para disparar a resposta do sistema? |
| "Então [resultado]" | O que muda na tela depois da ação? Mensagem, redirecionamento, atualização? |

---

### Exemplo: lendo uma história e traduzindo para tela

**História corrigida (base no exemplo da Matrix):**

```
Como atendente da biblioteca
Quero registrar o empréstimo de um exemplar para um usuário regular
Para que o sistema controle a saída do livro e informe a data de devolução

Dado que o usuário está com cadastro ativo e sem pendências e existe exemplar disponível
Quando a atendente confirmar o empréstimo
Então o sistema deve registrar a saída, alterar o status do exemplar para "emprestado"
e exibir a data de devolução (7 dias corridos para aluno)

Dado que o usuário já atingiu o limite de empréstimos
Quando a atendente tentar registrar um novo empréstimo
Então o sistema deve bloquear a operação e informar quantos empréstimos estão ativos

Dado que o usuário possui multa ou livro em atraso
Quando a atendente tentar registrar um novo empréstimo
Então o sistema deve bloquear a operação e exibir a pendência existente
```

**O que o protótipo precisa ter (direto da história):**

Do "Como": a tela é da atendente — não é self-service, não é app do aluno. É um painel administrativo.

Do "Quero" + "Para": o fluxo principal é: buscar usuário → buscar exemplar → confirmar empréstimo → ver data de devolução. Isso são 4 momentos distintos na tela.

Dos cenários:
- Estado 1 (fluxo principal): campos para busca de usuário e exemplar + botão de confirmar + tela de confirmação com data
- Estado 2 (limite atingido): mesma tela, mas ao confirmar aparece bloqueio com contagem de empréstimos ativos
- Estado 3 (pendência): mesma tela, mas ao confirmar aparece bloqueio com detalhe da pendência

O que o protótipo **não** precisa ter agora:
- acabamento visual
- cores ou ícones definitivos
- navegação entre todas as telas do sistema
- dados reais de usuários

O que o protótipo **precisa** deixar claro:
- quem é o ator (quem usa essa tela)
- quais campos existem
- o que acontece em cada estado (sucesso, bloqueio por limite, bloqueio por pendência)
- qual informação confirma que o empréstimo foi registrado

---

## Resumo para a próxima entrega

Antes de entregar a história, verifique:

**"Como":**
- É um papel real, não genérico?
- Se o fluxo tem regras diferentes por perfil, há histórias separadas?

**"Quero":**
- Descreve uma única ação funcional?
- É específico o suficiente para imaginar uma tela?
- As condições e regras foram movidas para os cenários?

**"Para":**
- Responde por que isso tem valor para o ator?
- Não é a próxima etapa do processo?
- Não é vago ("para usar o sistema", "para gerenciar etc.")?

**Cenários:**
- Tem pelo menos um fluxo principal?
- Tem pelo menos um cenário alternativo?
- Cada cenário tem Dado / Quando / Então?

**Teste final:** entregue a história para outra pessoa sem explicar nada. Se ela conseguir imaginar o que precisa aparecer na tela, a história está boa. Se ela precisar perguntar, a história ainda está incompleta.
