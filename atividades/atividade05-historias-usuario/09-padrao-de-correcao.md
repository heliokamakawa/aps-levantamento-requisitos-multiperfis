# Padrão de Correção — Atividade 05 (Histórias de Usuário)

> Objetivo: gerar correções consistentes, rastreáveis e fáceis de continuar em **todas as equipes**, sem alterar os arquivos originais recebidos.

---

## Entradas (o que ler antes de corrigir)

- Entrega do aluno: `equipes/<Equipe>/atividade05/entregas-recebidas/*.md`
- Orientação de escrita: `atividades/atividade05-historias-usuario/08-orientacao-correcao-precisa.md`
- Regras confirmadas no levantamento (referência de correção): `atividades/atividade05-historias-usuario/padrao-correcao-parcial.md`
- Memória contínua da equipe: `equipes/<Equipe>/lu_acompanhamento.md`

---

## Saídas (o que produzir)

### Obrigatórias

1. **Registrar a ação antes de executar** em `diretrizes/operacao/log-operacoes.md`.
2. `equipes/<Equipe>/atividade05/feedback-parcial-DD-MM.md` (curto, direto, 3–6 blocos/itens).
3. Atualizar `equipes/<Equipe>/lu_acompanhamento.md` com:
   - o que foi recebido
   - conceito (se aplicável)
   - principais avanços e lacunas
   - referência aos arquivos gerados

### Quando solicitado (ou quando a equipe pedir detalhes)

- `equipes/<Equipe>/atividade05/devolutiva-<nome-curto>-DD-MM.md` (detalhada, pedagógica, com exemplos).
- `equipes/<Equipe>/atividade05/versao-revisada-<nome-curto>-DD-MM.md` (histórias reescritas, prontas para protótipo).

> Regra: **não editar** o arquivo em `entregas-recebidas/`. A versão revisada vira um novo arquivo.
> Regra de forma: na **devolutiva**, evitar seção do tipo “Para a próxima aula” (checklist prescritivo). Prefira fechar com 1–2 frases objetivas ou com uma lista curta de “ajustes essenciais”, sem virar roteiro de tarefa.

---

## Regra de correção (sem “gabarito”)

- Use o gabarito e a memória da equipe para **avaliar internamente**, mas evite “entregar a resposta” no texto do aluno.
- Prefira orientar pela **forma**: clareza do Como/Quero/Para, separação de fluxos, completude de cenários e explicitação de decisões.
- Quando aparecer uma lacuna de regra (ex.: “por dia de atraso”, “diretor sem X”), peça que a equipe **explicite a decisão e a fonte** (qual evidência do levantamento sustenta).
- Evite frases vagas como “verificar antes de fechar”. Como não há novo contato com personas nesta fase, a orientação deve ser executável:
  - “revisar o material já levantado (entrevistas/JAD/anotações)”
  - “se não houver evidência, marcar no texto como não definido e não assumir no protótipo”

---

## Uso de IA (ética e transparência)

- IA é **permitida** na disciplina, mas nesta fase a recomendação formativa é conseguir produzir as HUs **sem depender de IA** (para construir entendimento real).
- Se a equipe usar IA, a entrega deve incluir declaração transparente conforme `diretrizes/etica/politica-uso-ia.md`.
- Não deduzir uso/nível de IA por “estilo do texto”; basear-se na declaração da equipe e nos rastros documentados.
- Se aparecer **template/estrutura vazia** na entrega (campos em branco, RNXX/RFXX, seções “a preencher”, prompts colados), corrigir como problema de forma: remover o template e entregar apenas o conteúdo final.

---

## Convenções de nomes (para padronizar)

- Data no nome: `DD-MM` (ex.: `08-04`)
- `<nome-curto>`: primeiro nome ou identificador curto (ex.: `arthur`)

Exemplos:

- `equipes/Soft and Ware/atividade05/feedback-parcial-08-04.md`
- `equipes/Soft and Ware/atividade05/devolutiva-arthur-08-04.md`
- `equipes/Soft and Ware/atividade05/versao-revisada-arthur-08-04.md`

---

## Processo (passo a passo)

1. **Log (antes de tudo):** registrar a ação planejada em `diretrizes/operacao/log-operacoes.md`.
2. **Diagnóstico rápido:** listar as histórias existentes e seus módulos (cadastro, empréstimo, devolução, multas etc.).
3. **Checagem de regra (aderência):** conferir regras críticas no gabarito:
   - multa por **dia útil**
   - diretor: **sem prazo, sem limite, sem multa**
   - reserva/renovação/referência (quando aparecerem)
   - **Importante:** essas checagens são para consistência interna; no feedback ao aluno, preferir pedir explicitação da regra e da fonte, sem “entregar o gabarito”.
4. **Checagem de precisão (Como/Quero/Para):**
   - ator é papel real?
   - “Quero” é **uma ação** do sistema (não “consulta genérica”, nem processo)?
   - “Para” descreve **valor** (não “para realizar X”)?
   - se o fluxo é **mediado no balcão**, escolher conscientemente o ponto de vista (operador do sistema vs beneficiário) e manter consistência nos cenários (sem troca de sujeito “solta”).
5. **Checagem de cenários:**
   - existe fluxo principal completo?
   - existe pelo menos 1 alternativo (bloqueio/erro/exceção)?
   - Dado/Quando/Então não está incompleto (ex.: “Então o sistema deve registrar …” sem dizer o quê).
   - cenários de pendência/regularidade descrevem **validação automática** (gatilhada por iniciar/confirmar o fluxo), sem virar “passo manual” separado.
6. **Produzir o feedback parcial:** registrar 3–6 pontos objetivos + orientação do próximo passo.
7. **Produzir devolutiva (se aplicável):** explicar “por que” e mostrar “como corrigir” com exemplos curtos.
   - Tom: direto e curto. Evitar analogias longas e “aula paralela”.
   - Estrutura sugerida: “o que você entregou” → “ajustes essenciais” → (opcional) 1 exemplo curto.
8. **Produzir versão revisada (se solicitado):** reescrever as histórias necessárias, mantendo a intenção do aluno e corrigindo:
   - cabeçalhos fracos (Quero/Para)
   - mistura de fluxos (ex.: busca dentro de empréstimo)
   - regras incompletas/ambíguas
   - troca de sujeito (um ator no “Como” e outro no “Quando”)
9. **Atualizar memória da equipe:** registrar no `lu_acompanhamento.md` o que foi feito e o que falta.
10. (Opcional) **Completar o log** com o resultado no mesmo bloco (ajuda muito na continuidade).

---

## Checklist (copiar/colar)

### Cabeçalho (Como/Quero/Para)
- [ ] “Como” = papel real do ator
- [ ] “Quero” = 1 ação funcional específica
- [ ] “Para” = valor concreto para o ator (não repete o Quero)
- [ ] Se o fluxo é de balcão, o texto deixa claro se é “operado” (atendente) ou “autoatendimento” (aluno) e o protótipo segue a mesma escolha

### Cenários (Dado/Quando/Então)
- [ ] Fluxo principal completo
- [ ] Pelo menos 1 alternativo relevante
- [ ] Sem “Então” incompleto
- [ ] Sem troca de sujeito (se trocar, separar histórias por ator)
- [ ] Pré-condição (pendência/regularidade) não virou etapa manual: o “Quando” é a tentativa de seguir no fluxo e o sistema checa automaticamente

### Regras do levantamento (gabarito)
- [ ] Multa por **dia útil**
- [ ] Diretor sem multa (explícito)
- [ ] Limites/prazos por perfil (se o aluno cobrir perfis)

---

## Correções recorrentes (padrão de ajuste)

1. **“Quero consultar um livro / Para realizar um empréstimo”**
   - Ajustar para um “Quero” que descreva o que a tela faz (registrar empréstimo / registrar devolução / registrar reserva).
   - Ajustar “Para” para valor (controle de saída, saber data de devolução, evitar penalidade etc.).
   - **Se o cabeçalho estiver repetido em “várias histórias”** (ex.: 4 perfis com o mesmo Quero/Para), tratar como **1 história** e mover as variações para **cenários**:
     - Ex.: “Dado que o usuário é aluno…” / “Dado que o usuário é professor…” com regras de prazo/limite no “Então”.
     - Separar em histórias diferentes **somente** quando o ator/interface realmente mudar (ex.: aluno no autoatendimento vs atendente no balcão) ou quando o fluxo tiver passos diferentes, e não apenas parâmetros (prazo/limite).

2. **Busca misturada com empréstimo**
   - Separar em uma história própria: “buscar/filtrar livro no acervo”.

3. **Multa sem tipo de dia**
   - Exigir que a história explicite o tipo de dia (corridos vs úteis) e registre qual evidência do levantamento sustenta a escolha.

4. **Perfil (ex.: diretor) descrito em menos dimensões**
   - Quando um perfil tiver menos detalhes do que os demais, orientar a manter consistência: declarar explicitamente as mesmas dimensões usadas nos outros perfis (ou declarar “não se aplica” / “não definido no levantamento”), sem sugerir a regra correta.

5. **Troca de sujeito no cenário**
   - Se o “Quando” é executado por outra pessoa, separar em histórias distintas por ator (ex.: aluno entrega; atendente registra).

6. **Cenário incompleto**
   - Completar “Então” com o que o sistema registra e em qual estrutura (campos, vínculos, status).

7. **Pré-condição (pendências) modelada como passo manual**
   - Se a intenção é que o sistema bloqueie automaticamente empréstimo/reserva quando houver pendência, o cenário deve ser do tipo:
     - “Quando o operador tentar confirmar o empréstimo” → “Então o sistema bloqueia e informa a pendência”.
   - Evitar escrever como se fosse uma tarefa separada (“Quando o operador verificar a situação…”), a menos que o levantamento tenha dito que existe uma ação manual/tela específica de verificação.
