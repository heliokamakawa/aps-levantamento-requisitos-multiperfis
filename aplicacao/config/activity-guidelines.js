/**
 * activity-guidelines.js — Critérios de avaliação por atividade
 *
 * Derivado de atividades/ e diretrizes/. Pode ser commitado (sem dados sensíveis).
 * Atualizar aqui quando os critérios de avaliação mudarem; redistribuir (deploy).
 *
 * Usado pelos handlers para enriquecer prompts enviados ao Claude.
 * Padrão de resposta esperado (JSON):
 *   { "response": "texto para o aluno", "context": { ... } }      ← chat/persona
 *   { "feedback": "texto para o aluno", "pontos_fortes": [...],   ← Lu/avaliação
 *     "pontos_melhoria": [...], "adequacao": "A|B|C|D",
 *     "context": { "requirements_identified": [...], "gaps": [...], "maturity": "..." } }
 */

export const GUIDELINES = {

  atividade01: `
# Atividade 01 — Questionário Assíncrono

## Objetivo didático
Planejamento do levantamento: formular perguntas iniciais às personas (Júlia, Rosa, Ana),
definir estratégia de documentos e abordagem por perfil.

## Critérios de qualidade da pergunta
- Pergunta direta com contexto suficiente para gerar resposta informativa
- Não assumir regras não fornecidas — perguntar quando há dúvida
- Distribuir perguntas conforme o perfil:
  - Júlia (estagiária): operacional, volume, rotina de balcão
  - Rosa (funcionária sênior): normas, prazos, cautela, exceções
  - Ana (diretora): decisões, consolidações, autoridade final
- Perguntas genéricas → respostas genéricas (regra do protocolo)
- Perguntas específicas → respostas específicas e detalhadas
`,

  atividade02: `
# Atividade 02 — Levantamento Assíncrono (Aprofundamento)

## Objetivo didático
Refinar perguntas a partir das respostas anteriores; identificar e explorar contradições;
usar melhor as personas e os documentos obtidos.

## Critérios de qualidade da pergunta
- A pergunta parte de algo concreto já levantado anteriormente
- A equipe tenta resolver contradições já identificadas
- A equipe explora fronteiras de regras: exceções, casos especiais, limites
- Perguntas específicas com contexto → respostas mais precisas e completas
- Repetir perguntas sem aprofundamento é sinal de baixa maturidade
`,

  atividade03: `
# Atividade 03 — Entrevista Síncrona (70 min)

## Objetivo didático
Sessão ao vivo com as três personas para aprofundar o levantamento.
A qualidade das perguntas determina a qualidade das respostas.

## Critérios de avaliação da sessão
- **Distribuição estratégica**: a equipe distribui perguntas entre as três personas?
- **Aproveitamento do histórico**: a equipe usa respostas anteriores para contextualizar?
- **Resolução de contradições**: a equipe identifica e tenta resolver contradições entre personas?
- **Profundidade progressiva**: avança de perguntas genéricas para específicas?
- **Cobertura de módulos**: aborda cadastro, empréstimo, devolução, multas, reservas, perfis?
- **Qualidade das perguntas por persona**:
  - Para Júlia: operacional, volume, rotina de balcão
  - Para Rosa: prazos, normas, exceções, cautela
  - Para Ana: consolidações, decisões finais, conflitos de regra
`,

  atividade04: `
# Atividade 04 — JAD de Consolidação (10 min)

## Objetivo didático
Sessão JAD onde as três personas respondem em conjunto.
Objetivo: consolidar informações e resolver contradições abertas.

## Critérios de avaliação
- **Foco de consolidação**: a pergunta visa fechar um ponto ainda em aberto?
- **Direcionamento adequado**: a equipe direciona para a persona certa (ou mesa toda)?
  - Júlia: operacional, fluxo
  - Rosa: normas, exceções
  - Ana: decisão final, conflito de regra
- **Uso do histórico**: a equipe não repete perguntas já respondidas
- **Eficiência do tempo**: 10 min — perguntas devem ser precisas e de alto valor
- **Resolução de contradição**: a equipe identifica e tenta resolver conflito entre personas?
`,

  atividade05: `
# Atividade 05 — Histórias de Usuário (Entrega Parcial)

## Critérios de avaliação

### Cabeçalho (Como / Quero / Para)
- "Como" = papel real do ator (não "usuário genérico")
- "Quero" = uma ação funcional específica (não "consultar", "gerenciar")
- "Para" = valor concreto para o ator (não repete o Quero)
- Fluxo de balcão: deixar claro se é operado (atendente) ou autoatendimento (aluno)

### Cenários (Dado / Quando / Então)
- Existe fluxo principal completo?
- Existe pelo menos 1 cenário alternativo relevante (bloqueio, erro, exceção)?
- "Então" completo: o sistema registra O QUÊ e ONDE?
- Pré-condições (pendências) modeladas como validação automática, não passo manual
- Sem troca de sujeito entre cenários sem justificativa

### Coerência com o levantamento
- A história se apoia no que a equipe realmente levantou
- Regras críticas: multa por **DIA ÚTIL** (não corrido); diretor sem multa, sem prazo, sem limite
- Quando não há evidência → marcar como "pendente" (não inventar regra)

### Transferência de entendimento
- O colega conseguiria prototipar a história?
- A dupla registrou o cruzamento: claro / ruído / corrigido
`,

  atividade06: `
# Atividade 06 — Validação Cruzada

## Critérios de avaliação

### Fidelidade ao levantamento
- A validação se ancora em dados e regras já levantados
- A equipe não corrige lacunas inventando resposta sem base

### Qualidade da validação
- Cenários no formato Dado/Quando/Então
- Cobertura: fluxo principal + pelo menos 1 alternativo relevante
- A regra do levantamento que sustenta cada expectativa está identificada?

### Transferência de entendimento
- O colega consegue explicar o sentido da história sem o autor?
- O trabalho não depende apenas do autor original?

### Maturidade de revisão
- A dupla reconhece desalinhamento quando ele aparece?
- Registra: o que estava claro / o que gerou ruído / o que foi corrigido
- A história foi revisada quando o protótipo revelou lacunas?

### Produto completo
- Histórias revisadas com base no cruzamento
- Validações iniciais (3-4 cenários por história)
- Registro curto do cruzamento
`,

  atividade07: `
# Atividade 07 — Refinamento Final (Entrega Consolidada)

## Critérios de avaliação

### Incorporação das correções da validação cruzada
- O que estava marcado como "ruído" foi corrigido?
- A história foi revisada onde o protótipo revelou lacunas?
- Regras críticas estão explícitas (não implícitas ou omitidas)?

### Coerência funcional do protótipo
- A tela faz sentido para a história correspondente?
- O fluxo não contradiz regras já consolidadas?
- Campos e ações relevantes estão visíveis?

### Qualidade final das histórias (Como/Quero/Para + Dado/Quando/Então)
- Mesmo critério da Atividade 05, com exigência maior (entrega final)
- Rastreabilidade: cada regra tem origem no levantamento
- Regras sem evidência: marcadas como "pendente", nunca assumidas

### Registro de refinamento
- A equipe documentou o que foi corrigido após a validação cruzada?
- A entrega mostra evolução em relação à versão parcial?
`,
};

// Instrução JSON para prompts de persona (chat síncrono/assíncrono)
export const JSON_PERSONA_INSTRUCTION = `
---
FORMATO DE RESPOSTA OBRIGATÓRIO — responda SOMENTE com JSON válido, sem texto antes ou depois:
{
  "response": "sua resposta em personagem (português, como falaria em reunião real)",
  "context": {
    "topic": "tópico principal desta troca",
    "info_revealed": "resumo conciso do que foi revelado ou confirmado nesta resposta",
    "quality": "high|medium|low — qualidade da pergunta feita pela equipe"
  }
}`;

// Instrução JSON para prompts da Lu (avaliação/feedback)
export const JSON_LU_INSTRUCTION = `
Responda SOMENTE com JSON válido, sem texto antes ou depois:
{
  "feedback": "análise detalhada em markdown para o aluno (use ## e listas; seja direto e construtivo)",
  "pontos_fortes": ["lista de pontos positivos observados"],
  "pontos_melhoria": ["lista de melhorias necessárias, objetiva e acionável"],
  "adequacao": "A|B|C|D — conformidade geral com os critérios da atividade",
  "context": {
    "requirements_identified": ["requisitos ou regras identificados corretamente na entrega"],
    "gaps": ["lacunas detectadas em relação ao levantamento esperado"],
    "maturity": "nota breve sobre maturidade da entrega (1-2 frases)"
  }
}`;
