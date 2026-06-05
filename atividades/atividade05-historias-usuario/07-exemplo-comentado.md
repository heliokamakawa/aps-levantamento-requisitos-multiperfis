# Exemplo — Anatomia de uma História de Usuário

> Exemplo comentado linha a linha. O objetivo é mostrar o que cada parte faz, o que não pode faltar e os erros mais comuns de quem está aprendendo.

---

## A história

```
Como usuário cadastrado
Quero realizar login no sistema
Para acessar minha área restrita com segurança
```

```
# "Como" define o ator — quem usa, não quem constrói
# "Quero" define UMA ação do sistema — específica e funcional
# "Para" define o benefício real para esse ator
```

Esta história está correta porque:

- o ator é específico (não "usuário" genérico sem contexto — aqui "cadastrado" é a condição relevante)
- o objetivo descreve uma ação do sistema, não um conceito
- o valor é real para quem usa — não repete a ação, não vira outra funcionalidade

---

## Diferença crítica: Quero vs Para

```
"Quero" = o que o sistema deve permitir (a ação)
"Para"  = por que isso importa (o benefício)
```

O "Para" não pode ser:

```
# Para usar o sistema                → vago, não diz nada
# Para realizar o agendamento        → virou outra funcionalidade
# Para realizar o login              → só repetiu o "Quero"
```

---

## Comparação: fraco, melhorado, errado

**História fraca — valor vago:**

```
Como usuário cadastrado, quero realizar login no sistema, para acessar o sistema
# "Para acessar o sistema" não agrega — todo login faz isso
```

**História fraca — valor impreciso:**

```
Como usuário cadastrado, quero realizar login para validar meus dados
# Quem quer "validar dados"? Isso é detalhe técnico, não benefício do usuário
```

**História errada — mistura funcionalidades:**

```
Como usuário cadastrado, quero consultar dados para fazer login
# "Consultar dados" e "fazer login" são ações distintas — a história misturou as duas
```

**História correta:**

```
Como usuário cadastrado
Quero realizar login no sistema
Para acessar minha área restrita com segurança
# Ator específico, ação única, benefício claro e real
```

---

## Regra prática

```
Como [quem], quero [uma única ação], para [benefício concreto]
```

```
# "Quero" = funcionalidade única — não mistura, não é genérico
# "Para"  = valor real para esse ator — não repete, não vira outra funcionalidade
```

---

## Cenários (Dado / Quando / Então)

A história define a intenção. Os cenários definem o comportamento do sistema.

Uma história sem cenários é um enunciado — ela diz o que se quer, mas não permite que outra pessoa entenda como o sistema deve agir.

---

### 1. Fluxo principal — acesso bem-sucedido

```
Dado que o usuário possui cadastro ativo no sistema
Quando ele informa e-mail e senha corretos e confirma o login
Então o sistema autentica e redireciona para sua área inicial
```

```
# "Dado que" estabelece o contexto — o que precisa ser verdade antes da ação
# "Quando"   descreve a ação do ator
# "Então"    descreve o comportamento esperado do sistema
```

---

### 2. Credenciais inválidas

```
Dado que o usuário está na tela de login
Quando ele informa e-mail ou senha incorretos
Então o sistema nega o acesso e exibe: "E-mail ou senha inválidos"
```

```
# Cenários alternativos respondem: o que acontece quando algo não segue o fluxo principal?
# A mensagem de erro é parte do comportamento — não detalhe de implementação
```

---

### 3. Bloqueio por tentativas consecutivas

```
Dado que o usuário errou a senha 5 vezes seguidas
Quando ele tenta fazer login novamente
Então o sistema bloqueia o acesso por 15 minutos e informa o motivo
```

```
# A regra de negócio (5 tentativas, 15 minutos) vai dentro do cenário
# Não existe lista separada de "regras de negócio" — elas aparecem nos Dados e Então
```

---

### 4. Tentativa durante bloqueio

```
Dado que o usuário está com acesso bloqueado por tentativas inválidas
Quando ele tenta fazer login antes de o bloqueio expirar
Então o sistema nega o acesso e informa o tempo restante
```

```
# Cada cenário cobre uma condição distinta
# Um único fluxo principal + cenários alternativos relevantes = história completa
```

---

## O que este exemplo mostra

Uma história de usuário bem escrita faz três coisas:

- define quem usa, o que quer e por que importa
- sustenta cenários que outra pessoa consegue ler e prototipar sem perguntar nada
- embute as regras de negócio nos cenários, não em lista separada

Uma história curta pode ser boa.

Uma história curta e vaga continua sendo ruim.
