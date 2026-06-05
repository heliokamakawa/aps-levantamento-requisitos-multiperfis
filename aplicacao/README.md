# BiblioFIP — Aplicação Web

Plataforma web educacional para a disciplina APS (IFPR Paranavaí, 2026). Cloudflare Worker único + frontend HTML estático. Sete atividades progressivas de levantamento de requisitos com personas IA e assistente pedagógica Lu.

---

## Arquitetura

```
aplicacao/
├── config/
│   ├── activity-config.js              ← parâmetros técnicos das atividades (público)
│   ├── activity-guidelines.js          ← critérios de avaliação por atividade (público)
│   ├── simulation-config.example.js    ← template: equipes e senhas
│   ├── persona-prompts.example.js      ← template: prompts das personas e da Lu
│   └── private/                        ← dados reais do professor (gitignored)
│       ├── simulation-config.js        ← equipes, senhas, senha do professor
│       ├── persona-prompts.js          ← prompts reais (gabarito, personas, Lu)
│       └── README.md                   ← o que deve estar aqui e por quê
│
├── frontend/
│   ├── index.html                      ← dashboard: login + grid das 7 atividades
│   ├── shared/style.css                ← design system CSS
│   ├── atividade01/index.html          ← assíncrona — questionário inicial
│   ├── atividade02/index.html          ← assíncrona — aprofundamento
│   ├── atividade03/index.html          ← síncrona (chat 70 min)
│   ├── atividade04/index.html          ← síncrona (JAD 10 min)
│   ├── atividade05/index.html          ← submissão de histórias de usuário
│   ├── atividade06/index.html          ← validação cruzada
│   └── atividade07/index.html          ← refinamento final
│
└── backend/
    ├── worker.js                       ← roteador + logging HTTP automático
    ├── wrangler.toml                   ← configuração de deploy (Cloudflare)
    ├── utils.js                        ← utilitários: Claude, KV, log, contexto, e-mail
    └── handlers/
        ├── atividade01.js              ← POST /api/ativ01/*
        ├── atividade02.js              ← POST /api/ativ02/*
        ├── atividade03.js              ← POST /api/ativ03/*
        ├── atividade04.js              ← POST /api/ativ04/*
        ├── atividade05.js              ← POST /api/ativ05/*
        ├── atividade06.js              ← POST /api/ativ06/*
        └── atividade07.js              ← POST /api/ativ07/*
```

---

## Atividades

| # | Tipo | Tempo | Descrição |
|---|------|-------|-----------|
| 01 | Assíncrona | Livre | Questionário inicial — perguntas individuais às personas |
| 02 | Assíncrona | Livre | Aprofundamento — refinar com base em respostas anteriores |
| 03 | Síncrona | 70 min | Chat ao vivo — uma persona por vez, delays realistas |
| 04 | Síncrona | 10 min | JAD — todas as personas respondem em conjunto, bônus pós-tempo |
| 05 | Assíncrona | Livre | Histórias de usuário parciais + cenários Dado/Quando/Então |
| 06 | Assíncrona | Livre | Validação cruzada — protótipo do colega + registro de cruzamento |
| 07 | Assíncrona | Livre | Refinamento final — entrega consolidada, conceito fechado |

---

## Como o sistema funciona

### Entrada (aluno → backend)
- O aluno envia pergunta ou submissão pelo frontend
- O handler junta a mensagem com as **diretrizes da atividade** (`activity-guidelines.js`)
- Envia tudo ao Claude com o prompt da persona ou da Lu

### Saída (backend → aluno)
- Claude retorna **JSON estruturado**:
  - `"response"` (chat) ou `"feedback"` (avaliação) → exibido ao aluno
  - `"context"` → salvo no log de contexto da equipe no KV
- Para atividades de avaliação (05/06/07): também retorna `pontos_fortes`, `pontos_melhoria`, `adequacao`

### Logging automático (KV — TTL 30 dias)
| Chave | Conteúdo |
|-------|---------|
| `log:{equipe}:{data}:{ts}:{endpoint}` | Cada request/response HTTP (body sanitizado, sem senha) |
| `claude:{equipe}:{data}:{ts}:{modelo}` | Cada chamada Claude: modelo, tokens in/out, duração, preview |
| `ctx:{activityId}:{equipe}` | Log acumulado de contexto extraído das interações (TTL 180d) |
| `feedback:{activityId}:{equipe}` | Último feedback da Lu para a equipe (TTL 60d) |

### E-mail (EmailJS — fire-and-forget)
Todas as atividades enviam e-mail ao professor:
- **01/02**: cada resposta de persona
- **03/04**: relatório final (endpoint `/email` acionado pelo frontend)
- **05/06/07**: submissão + feedback da Lu

---

## Pré-requisitos

- Conta [Cloudflare](https://cloudflare.com) (plano gratuito suficiente)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) — `npm install -g wrangler`
- Chave de API [Anthropic](https://console.anthropic.com) (**obrigatória** — configurar antes do deploy)
- Conta [EmailJS](https://www.emailjs.com) — opcional, para envio de e-mail

---

## Configuração e deploy

### 1. Arquivos sensíveis

Copie os templates para `config/private/` (pasta ignorada pelo git):

```bash
mkdir -p config/private
cp config/simulation-config.example.js config/private/simulation-config.js
cp config/persona-prompts.example.js   config/private/persona-prompts.js
```

Edite `config/private/simulation-config.js`:
- Nomes e senhas das equipes
- Senha do professor

Edite `config/private/persona-prompts.js`:
- Gabarito de requisitos (trivial / médio / difícil)
- Prompts de Júlia, Rosa, Ana e Lu por atividade

> Veja `config/private/README.md` para detalhes sobre o que cada arquivo deve conter.

### 2. Atualizar imports nos handlers

Os handlers importam de `../../config/simulation-config.js` e `../../config/persona-prompts.js`. Após mover para `private/`, ajuste os caminhos ou use symlinks:

```bash
# Opção A — symlinks (Linux/Mac)
ln -s private/simulation-config.js config/simulation-config.js
ln -s private/persona-prompts.js   config/persona-prompts.js

# Opção B — editar os imports nos handlers para ../../config/private/...
```

### 3. KV Namespace

```bash
cd backend
wrangler kv namespace create SESSOES
wrangler kv namespace create SESSOES --preview
```

Copie os IDs gerados para `backend/wrangler.toml`.

### 4. Secrets

```bash
cd backend

# Obrigatório
wrangler secret put ANTHROPIC_KEY

# Opcionais (e-mail)
wrangler secret put EJ_SVC     # EmailJS Service ID
wrangler secret put EJ_TPL     # EmailJS Template ID
wrangler secret put EJ_PUB     # EmailJS Public Key
wrangler secret put EJ_DEST    # E-mail de destino (professor)
```

### 5. Deploy

```bash
cd backend
wrangler deploy
```

### 6. Configurar a URL no frontend

Após o deploy, copie a URL do Worker e substitua em cada `frontend/*/index.html`:

```js
const API_BASE = 'https://bibliofip-simulation.seu-subdominio.workers.dev';
```

### 7. Hospedar o frontend

Opções (HTML estático):
- **Cloudflare Pages**: `wrangler pages deploy frontend/`
- **GitHub Pages**: commitar a pasta `frontend/`
- **Local**: `http://localhost:8787` + abrir os HTMLs diretamente

---

## Desenvolvimento local

```bash
cd backend
wrangler dev
```

No frontend, troque temporariamente:
```js
const API_BASE = 'http://localhost:8787';
```

---

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `ANTHROPIC_KEY` | ✅ Sim | Chave da API Claude (Anthropic) |
| `EJ_SVC` | Opcional | EmailJS Service ID |
| `EJ_TPL` | Opcional | EmailJS Template ID |
| `EJ_PUB` | Opcional | EmailJS Public Key |
| `EJ_DEST` | Opcional | E-mail de destino dos relatórios |

---

## Endpoints do Worker

### Utilitários
```
GET  /api/health           → { ok, ts }
POST /api/logs/http        → lista logs HTTP por equipe/data   (professor)
POST /api/logs/claude      → lista logs Claude por equipe/data (professor)
```

### Atividades 01 e 02 (assíncronas — persona chat)
```
POST /api/ativXX/login     → autenticar equipe
POST /api/ativXX/ask       → pergunta a persona → JSON { response, context }
POST /api/ativXX/history   → histórico da equipe
```

### Atividade 03 (síncrona — chat 70 min)
```
POST /api/ativ03/login         → autenticar + iniciar/retomar sessão
POST /api/ativ03/ask           → pergunta a persona → JSON { response, context } + delay
POST /api/ativ03/feedback      → Lu analisa pergunta → JSON { feedback, context }
POST /api/ativ03/report        → parecer final → JSON { feedback, pontos_fortes, adequacao }
POST /api/ativ03/end           → encerrar sessão
POST /api/ativ03/email         → enviar relatório por e-mail
POST /api/ativ03/backups/list  → listar backups (professor)
POST /api/ativ03/backups/get   → recuperar backup (professor)
```

### Atividade 04 (síncrona — JAD 10 min)
```
POST /api/ativ04/login         → autenticar + criar/retomar sessão
POST /api/ativ04/jad           → pergunta ao grupo → respostas coletivas + delay
POST /api/ativ04/feedback      → Lu analisa pergunta → JSON { feedback, context }
POST /api/ativ04/report        → parecer final → JSON { feedback, pontos_fortes, adequacao }
POST /api/ativ04/end           → encerrar sessão
POST /api/ativ04/email         → enviar relatório por e-mail
POST /api/ativ04/backups/list  → listar backups (professor)
POST /api/ativ04/backups/get   → recuperar backup (professor)
```

### Atividades 05, 06, 07 (assíncronas — upload de HU)
```
POST /api/ativXX/login     → autenticar equipe
POST /api/ativXX/submit    → submeter conteúdo → salva no KV + e-mail
POST /api/ativXX/feedback  → Lu avalia → JSON { feedback, pontos_fortes, pontos_melhoria, adequacao }
POST /api/ativXX/history   → histórico de submissões
```

---

## Segurança — o que nunca commitar

| Arquivo / pasta | Conteúdo sensível |
|-----------------|-------------------|
| `config/private/` | Senhas, gabarito, prompts reais |
| `diretrizes/private/` | Gabarito completo, prompts de personas, logs exportados |
| `backend/.wrangler/` | Cache local do Wrangler |
| `.env` | Variáveis de ambiente locais |

Qualquer um desses arquivos comprometeria a integridade pedagógica da simulação ou a privacidade dos alunos.

---

## Créditos

Projeto desenvolvido para a disciplina **APS — Engenharia de Software** | IFPR Campus Paranavaí | 2026.

