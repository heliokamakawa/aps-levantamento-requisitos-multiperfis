# BiblioFIP — Simulação de Levantamento de Requisitos com IA

Repositório da disciplina **Análise e Projeto de Sistemas (APS)** — IFPR Campus Paranavaí, 2026.

O projeto simula um ambiente real de levantamento de requisitos para o sistema de gestão de biblioteca da Faculdade Integrada Primavera (FIP/Apucarana). Equipes de alunos interagem com personas alimentadas pela API Claude (Anthropic) ao longo de sete atividades progressivas.

---

## Estrutura do repositório

```
biblioteca/
├── aplicacao/           ← sistema web executável (Cloudflare Worker + HTML estático)
├── atividades/          ← definição pedagógica e orientações de cada atividade
├── diretrizes/          ← visão do projeto, protocolos, ética e registros operacionais
├── equipes/             ← materiais e entregas por equipe (pseudonimizado para git)
├── diario_de_aula/      ← registro cronológico das aulas
└── privado/             ← material sensível do professor (gitignored)
```

> **Pastas privadas não fazem parte deste repositório** por razões de segurança e privacidade: prompts das personas e da Lu (gabarito), dados das equipes e alunos, senhas e configurações de deploy. Qualquer pasta `privado/` ou `private/` é bloqueada pelo `.gitignore`.

---

## Leitura recomendada (em ordem)

1. [`ORGANIZACAO.md`](ORGANIZACAO.md) — mapa geral do repositório
2. [`diretrizes/projeto/info.md`](diretrizes/projeto/info.md) — contexto, hierarquia documental e arquitetura
3. [`diretrizes/operacao/protocolo-de-respostas.md`](diretrizes/operacao/protocolo-de-respostas.md) — regras centrais da simulação
4. [`aplicacao/README.md`](aplicacao/README.md) — como instalar, configurar e fazer o deploy do sistema

---

## Fluxo das sete atividades

| # | Tipo | Descrição |
|---|------|-----------|
| 01 | Assíncrona | Questionário inicial — perguntas individuais às personas |
| 02 | Assíncrona | Levantamento de aprofundamento — refinar e explorar contradições |
| 03 | Síncrona (chat 70 min) | Entrevista ao vivo — uma persona por vez, delays realistas |
| 04 | Síncrona (JAD 10 min) | Consolidação — todas as personas respondem em conjunto |
| 05 | Assíncrona | Histórias de usuário parciais com cenários Dado/Quando/Então |
| 06 | Assíncrona | Validação cruzada — prototipação e validação entre colegas |
| 07 | Assíncrona | Refinamento final — entrega consolidada, conceito fechado aqui |

---

## Personas da simulação

| Persona | Papel | Característica |
|---------|-------|---------------|
| **Júlia** | Estagiária | Boa vontade, conhecimento parcial, preenche lacunas com "achômetro" |
| **Rosa** | Atendente sênior | Cautelosa, sabe o operacional, admite incerteza, resiste à responsabilidade |
| **Ana** | Bibliotecária-chefe | Autoridade máxima, respostas curtas e definitivas, consolida contradições |
| **Lu** | Assistente pedagógica | Socrática, dá feedback sem entregar o gabarito, avalia HUs por JSON |

As personas contradizem umas às outras em pontos estratégicos. A qualidade da informação obtida depende diretamente da qualidade das perguntas feitas.

