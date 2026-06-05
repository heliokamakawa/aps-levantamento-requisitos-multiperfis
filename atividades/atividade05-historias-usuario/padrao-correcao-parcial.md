# Padrão de Correção — Atividade 05 (Parcial 08/04/2026)

> Referência interna para avaliação das histórias de usuário entregues na primeira aula da Atividade 05.
> Contexto: entrega parcial, fase de aprendizagem. A avaliação deve registrar o estado do entendimento sem ser punitiva, mas deve ser precisa.

---

## Dimensões de Avaliação

### 1. Formato da história

| Aspecto | Critério |
|---|---|
| Cabeçalho | Usa Como / Quero / Para |
| Ator | Específico e relevante para o fluxo (não "usuário" genérico) |
| Objetivo | Descreve ação funcional, não o processo em si |
| Valor | O "para" faz sentido para aquele ator |
| Cenários | Usa Dado / Quando / Então |

**Erro recorrente nessa turma:**
- Objetivo vira o próprio processo: "Quero realizar um empréstimo" (para realizar um empréstimo)
- Ator genérico: "usuário", "administrador" em contexto onde caberia "atendente", "aluno", "professor"
- Dado/Quando/Então ausentes ou parcialmente preenchidos

---

### 2. Cobertura de cenários

| Aspecto | Critério |
|---|---|
| Fluxo principal | O caminho feliz está descrito e completo |
| Fluxo alternativo 1 | Pelo menos um caminho de exceção ou bloqueio |
| Fluxo alternativo 2+ | Variações relevantes cobertas (perfis, estados, restrições) |

**Sinal de cobertura insuficiente:** história com apenas fluxo principal; ator único quando o fluxo exige regras por perfil.

---

### 3. Aderência ao levantamento

Regras do sistema confirmadas pelas personas (referência para correção):

| Perfil | Limite de livros | Prazo de devolução | Multa por atraso |
|---|---|---|---|
| Aluno | 2 livros | 7 dias | R$ 1,00/dia útil |
| Funcionário | 3 livros | 10 dias | R$ 1,00/dia útil |
| Professor | 5 livros | 15 dias | R$ 1,00/dia útil |
| Diretor | Sem limite | Sem prazo | Sem multa |

| Tema | Regra confirmada |
|---|---|
| Multa — contagem | Dias úteis (Ana fechou; contradição com Júlia/Rosa que disseram dias corridos) |
| Reserva — elegibilidade | Somente para livros emprestados (em circulação) |
| Reserva — prazo de retirada | 3 dias após notificação |
| Renovação — aluno/funcionário | 1 vez; bloqueada se houver reserva ativa para o título |
| Renovação — professor | Pode renovar mesmo com reserva ativa |
| Referência | Não pode ser emprestada nem reservada |
| Multa por dano | Existe; valor não fechado precisamente no levantamento |
| Inativação de exemplar | Somente com pergunta explícita; Ana confirma |

**Erros de regra detectados nessa entrega:**
- Matrix: limite de 3 livros para aluno (correto é 2)
- Matrix: prazo de 2 dias úteis para retirada de reserva (correto é 3 dias)
- Matrix: "Livro Ocupado" bloqueia reserva quando livro está disponível (cenário invertido — reserva só existe para livro emprestado)
- Guilherme: pagamento online via PIX/Cartão (não confirmado no levantamento)

---

### 4. Profundidade e variedade

| Nível | Descrição |
|---|---|
| Abaixo do esperado | Menos de 3 histórias; sem cenários; apenas fluxo principal |
| Esperado para parcial | 2–4 histórias com cenários; ao menos 2 perfis distintos ou 2 módulos |
| Acima do esperado | Cobertura de múltiplos perfis + cenários de exceção + regras de negócio corretas |

---

### 5. Lastro no levantamento

A história deve refletir o que foi levantado nas atividades anteriores — não inventar funcionalidades.

**Sinal de risco:** funcionalidades que não apareceram no levantamento (ex.: pagamento online, módulos de gestão de fornecedores, acesso mobile nativo) ou regras inventadas sem base nas personas.

---

## Escala de Conceito para Atividade 05 Parcial

| Conceito | Descrição |
|---|---|
| A | Histórias completas (Como/Quero/Para + cenários); regras corretas; cobertura ampla; ator preciso |
| B | Histórias bem estruturadas com lacunas pontuais de regra ou cobertura |
| C | Formato presente mas cenários fracos ou ausentes; ou regras com erros significativos |
| D | Sem cenários; cobertura mínima; regras inventadas ou muito distantes do levantamento |

---

## Leitura por Equipe (08/04/2026)

| Equipe | Aluno(s) | Conceito parcial | Principal avanço | Principal lacuna |
|---|---|---|---|---|
| APSystems | Gabriel | C | Formato básico correto; temas relevantes | Sem cenários; 3 histórias muito rasas; sem regras de negócio |
| Soft and Ware | Arthur | A | Cobertura mais ampla da turma; todos os perfis; regras difíceis capturadas | Multa não diferencia dias úteis; diretor sem multa não mencionado |
| ApexSoftware | Guilherme | D | Identificou notificações e danos | Pagamento PIX/Cartão inventado; arquivo mistura anotações de aula; sem cenários |
| NorthStar Systems | Lethycia + Rafael | B | Lethycia com história excelente e cenários completos | Rafael com template de IA exposto e partes não preenchidas |
| Matrix | Thales + Victor | B | Estrutura coesa; 3 histórias completas com cenários | Limite de aluno errado (3 ao invés de 2); prazo de reserva errado (2 ao invés de 3 dias); cenário de reserva com lógica invertida |
