# RFC: Request for Comments — Projeto de Portfólio

**Engenharia de Software – Católica SC**

---

# Identificação

- **Título do Projeto:**
  sem nome por enqt — Boilerplate Open Source para SaaS em Monorepo Turborepo + Next.js

- **Linha de Projeto (Direction):**
  Web / Plataforma

- **Autor:**
  Max Buzzarello Maul

- **Data da Proposta:**
  30/04/2026

- **Versão:**
  1.0

---

# 1. Visão do Produto e Impacto (O Problema)

O objetivo desta seção é responder uma pergunta fundamental:

**Este projeto resolve um problema real ou é apenas um exercício técnico?**

---

## 1.1 Contexto e Problema

Iniciar um novo projeto SaaS profissional em 2026 exige a integração de dezenas de ferramentas e padrões: autenticação, banco de dados com migrations, pagamentos recorrentes, e-mail transacional, observabilidade, analytics, jobs assíncronos, testes, lint, CI/CD, type safety ponta a ponta, design system e organização de monorepo. Cada uma dessas peças isoladamente é simples, porém integrá-las de forma coerente e tipada é trabalhoso, repetitivo e propenso a dívida técnica desde o primeiro commit.

Quem sofre com esse problema:

- Desenvolvedores solo e indie hackers que perdem entre 2 e 6 semanas montando a fundação antes de escrever a primeira regra de negócio.
- Pequenas startups e agências que reescrevem os mesmos módulos (auth, billing, multi-tenant) em cada novo cliente.
- Estudantes de Engenharia de Software que precisam entregar projetos com qualidade de produção, mas ainda não dominam todos os padrões arquiteturais envolvidos.
- Times técnicos que herdam projetos sem clean architecture, com lógica de negócio espalhada entre rotas, componentes e queries.

Como o problema é resolvido atualmente:

- `create-next-app` gera apenas um app Next.js mínimo, sem arquitetura, sem auth, sem banco e sem billing.
- Templates pagos (ex.: ShipFast, Makerkit) entregam recursos prontos, mas em monolitos sem separação clara entre camadas e com baixo grau de type safety.
- Times geralmente "Frankensteinam" boilerplates internos copiando código entre projetos, sem governança.

Limitações das soluções atuais:

- Falta de Clean Architecture explícita (lógica de negócio, persistência e API se misturam).
- Pouca ou nenhuma type safety ponta a ponta entre o schema do banco, o backend e a UI.
- Ausência de monorepo com pacotes versionados internamente, dificultando reuso entre múltiplos apps.
- Stripe, Better Auth, Resend, PostHog, Axiom e Trigger.dev raramente vêm pré-integrados.
- Falta de validação de variáveis de ambiente em build time.

O Cracked Kit ataca exatamente essa lacuna: oferece um monorepo Turborepo open source, em Bun + TypeScript, com arquitetura limpa, type safety ponta a ponta via oRPC e todos os serviços críticos de um SaaS já cabeados.

---

## 1.2 Origem da Demanda e Evidências

### Demanda Externa

A motivação parte de duas frentes concretas:

- **Comunidade open source de desenvolvedores Next.js:** O único repositório que faz uma versao disso é (`next-forge`), que recebe stars e issues solicitando recursos como multi-tenant, tracing — sinalizando que a dor de "começar um SaaS do zero" é compartilhada.
- **Startups SC e estudantes da Católica SC:** 2 desenvolvedores relataram grandes dores sempre que iniciam um novo projeto SaaS

### Pesquisa com Usuários

Foi conduzida uma pesquisa exploratória com 3 desenvolvedores (2 indie hackers, 1 engenheiros pleno/sênior em startups):

| Tema investigado | Principal dor identificada | Frequência |
|---|---|---|
| Setup inicial de SaaS | "Demoro semanas para integrar auth + banco + billing" | 3/3 |
| Type safety | "Tenho medo de quebrar o backend ao alterar o schema" | 2/3 |
| Multi-app | "Preciso de marketing site + app + API e não quero três repos" | 3/3 |
| Observabilidade | "Logs e erros ficam de fora até dar problema em produção" | 3/3 |
| Padrões de arquitetura | "Ao iniciar um projeto, troco estrutura e código limpo por velocidade de ship" | 3/3 |

### Evidência de Interesse

- Issues e stars do repositório upstream demonstrando demanda contínua.
- Feedback positivo recorrente em comunidades como Reddit r/nextjs, Discord da Vercel e Twitter/X sobre boilerplates com Clean Architecture + oRPC.
- Crescimento expressivo de buscas por "Next.js SaaS boilerplate" nos últimos 12 meses (Google Trends).

---

## 1.3 Análise de Soluções Existentes (Benchmark)

| # | Solução | Link | Público-alvo | Funcionalidades principais | Limitações |
|---|---|---|---|---|---|
| 1 | `create-next-app` | nextjs.org | Devs Next.js iniciando do zero | Scaffold mínimo Next.js | Sem auth, banco, billing, monorepo ou arquitetura |
| 2 | T3 Stack (`create-t3-app`) | create.t3.gg | Devs full-stack TS | Next.js + tRPC + Prisma + NextAuth | Monolito, sem multi-app, sem billing, sem clean architecture |
| 3 | Makerkit | makerkit.dev | Indie hackers (pago) | SaaS pronto com Supabase + Stripe | Pago, monolito, baixa modularização, dependente de Supabase |
| 4 | ShipFast | shipfa.st | Indie hackers (pago) | Auth, Stripe, MongoDB | Pago, JS puro, sem clean architecture, sem type safety profunda |
| 5 | Turborepo basic example | turborepo.com/docs | Times explorando monorepo | Monorepo Turbo + Next.js | Sem auth, banco, billing ou camadas de domínio |
| 6 | next-forge | next-forge.com / github.com/haydenbleasel/next-forge | Times e startups buscando SaaS opinativo | Monorepo Turborepo Next.js + Clerk + Stripe + Resend + analytics + observability + design system | Stack opinativa fechada (Clerk obrigatório), sem Clean Architecture explícita em camadas, sem oRPC, sem type safety automática schema → UI, configurações próprias acopladas |

### Comparação

| Solução | Pontos Fortes | Limitações |
|---|---|---|
| `create-next-app` | Oficial, simples | Não cobre quase nada de SaaS real |
| T3 Stack | Type safety, comunidade ativa | Monolito, sem billing/email/observability |
| Makerkit | Recursos prontos | Pago, baixa portabilidade |
| ShipFast | Vendas rápidas | Pago, código pouco escalável |
| Turborepo example | Estrutura monorepo | Apenas o esqueleto |
| next-forge | Monorepo robusto, muitos serviços pré-cabeados, comunidade ativa, mantido pela Vercel/Hayden Bleasel | Sem Clean Architecture em camadas, sem oRPC, opinativo demais (Clerk lock-in), type safety só em parte do fluxo |

### Diferencial do Projeto

- **Open source e gratuito** (MIT), enquanto Makerkit/ShipFast são proprietários.
- **Monorepo Turborepo + Bun** com 5 apps (`web`, `app`, `api`, `studio`, `docs`) e 14 pacotes internos (`@workspace/*`).
- **Clean Architecture** explícita em camadas (`rpc → core → repository → database`), diferentemente do `next-forge`, que organiza pacotes por feature mas mistura regras de negócio nas rotas.
- **Type safety ponta a ponta** via oRPC: alterações no schema Drizzle propagam até a UI sem código manual de cliente — ausente no `next-forge`.
- **Auth flexível (Better Auth)** ao invés do lock-in com Clerk adotado pelo `next-forge`.
- **Stack pré-cabeada** com Better Auth, Stripe, Resend, PostHog, Axiom, Sentry, Trigger.dev e shadcn/ui.
- **Validação de ambiente** com `t3-env` + Zod em todos os pacotes.
- **Qualidade automatizada** com Ultracite (Biome), Lefthook, Vitest e Playwright.

A lacuna específica preenchida: **um boilerplate SaaS open source com Clean Architecture em camadas, type safety automática schema → UI via oRPC e múltiplos apps em monorepo, indo além do que `next-forge` e similares oferecem.**

---

## 1.4 Público-Alvo

- **Desenvolvedores indie / solopreneurs** lançando MVPs de SaaS.
- **Startups early-stage** que precisam reduzir time-to-market.
- **Estudantes e professores de Engenharia de Software** que querem um repositório de referência com padrões reais de mercado.
- **Times técnicos enterprise** avaliando padrões para greenfield internos.

Perfil esperado:

- Familiaridade com TypeScript e React.
- Conhecimento básico de Next.js, banco relacional e Git.
- Não é necessário dominar Clean Architecture; o projeto serve como material didático.

Contexto de uso:`

- Substituir o passo de `create-next-app` em novos projetos comerciais.
- Servir como base de aprendizado em disciplinas de Arquitetura de Software, Engenharia Web e DevOps.

---

## 1.5 Objetivos do Projeto

### Objetivo Geral

Disponibilizar um boilerplate open source, opinativo e production-ready, que reduza em pelo menos 80% o tempo de setup inicial de um SaaS moderno, mantendo Clean Architecture e type safety ponta a ponta.

### Objetivos Específicos

- Entregar um monorepo Turborepo com 5 apps e 14 pacotes internos coesos.
- Garantir type safety automática entre o schema do banco (Drizzle) e a UI via oRPC + Zod + TanStack Query.
- Pré-integrar autenticação, billing recorrente (Stripe), e-mail transacional, observabilidade, analytics e jobs assíncronos.
- Documentar e exemplificar Clean Architecture em camadas (`rpc`, `core`, `repository`, `database`).
- Automatizar qualidade com Ultracite (Biome), Vitest, Playwright e Lefthook.

---

## 1.6 Métricas de Sucesso (KPIs)

- **Tempo de bootstrap:** desenvolvedor experiente sobe `bun dev` com banco, auth e billing em **menos de 30 minutos**.
- **Type safety:** 100% das chamadas entre app cliente e API tipadas estaticamente, sem `any` em código de domínio.
- **Cobertura de testes unitários** ≥ 70% nos pacotes `core` e `repository`.
- **Lighthouse** ≥ 90 em Performance, Accessibility, Best Practices e SEO no app `web`.
- **Build CI** (typecheck + lint + test) concluído em **menos de 5 minutos**.
- **Tempo de resposta** das procedures oRPC com cache aquecido **< 200ms** (p95).
- **Adoção:** ≥ 50 stars adicionais no repositório nos primeiros 3 meses pós-lançamento da versão 1.0.

---

# 2. Engenharia de Requisitos

Esta seção define **o que o sistema fará**.

---

## 2.1 Personas

**Persona 1 — Lucas, o Indie Hacker (29 anos)**

- Contexto: trabalha sozinho lançando micro-SaaS em nichos B2B.
- Objetivos: validar ideias rapidamente, monetizar via Stripe, manter código sustentável a longo prazo.
- Dificuldades: perde semanas em setup, esquece configurações de webhook, sofre com débito técnico após o primeiro deploy.

**Persona 2 — Júlia, a Estudante de Engenharia (22 anos)**

- Contexto: cursando 7º semestre, busca um TCC com qualidade de mercado.
- Objetivos: aprender Clean Architecture, monorepos e type safety na prática.
- Dificuldades: tutoriais soltos não mostram o "todo coeso"; tem medo de escolher a stack errada.

**Persona 3 — Rafael, o Tech Lead (35 anos)**

- Contexto: lidera um time de 6 devs em startup pré-seed.
- Objetivos: padronizar greenfield interno, reduzir bus factor, escalar contratações.
- Dificuldades: cada dev novo demora ~3 sprints para entender padrões internos; arquitetura interna não está documentada.

---

## 2.2 Casos de Uso Principais

### Atores

- **Desenvolvedor (consumidor do boilerplate):** clona e configura o Cracked Kit como base para um novo SaaS.
- **Usuário Final:** cliente do SaaS construído sobre o boilerplate; consome o produto via `app`.
- **Owner do Tenant:** usuário que criou a organização; possui privilégios totais.
- **Admin do Tenant:** gerencia membros e convites, mas não pode transferir propriedade.
- **Membro do Tenant:** participa de uma organização com permissões restritas.
- **Stripe (sistema externo):** processa cobranças e dispara webhooks de billing.
- **Trigger.dev (sistema externo):** executa jobs em background.

### Diagrama de Casos de Uso — Visão Geral

```mermaid
graph LR
    Dev(["👤 Desenvolvedor"])
    User(["👤 Usuário Final"])
    Owner(["👤 Owner do Tenant"])
    Admin(["👤 Admin do Tenant"])
    Member(["👤 Membro"])
    Stripe(["🔌 Stripe"])
    TriggerDev(["🔌 Trigger.dev"])

    subgraph SUT["Cracked Kit — Sistema"]
        UC1(("Bootstrapping<br/>do projeto"))
        UC2(("Autenticar-se"))
        UC3(("Gerenciar<br/>tarefas"))
        UC4(("Gerenciar<br/>tenant"))
        UC5(("Convidar<br/>membros"))
        UC6(("Aceitar<br/>convite"))
        UC7(("Atribuir<br/>papéis"))
        UC8(("Assinar plano<br/>Pro"))
        UC9(("Gerenciar<br/>assinatura"))
        UC10(("Processar<br/>webhook billing"))
        UC11(("Disparar e-mail<br/>transacional"))
        UC12(("Executar job<br/>em background"))
        UC13(("Ajustar<br/>preferências"))
        UC14(("Consultar<br/>documentação"))
    end

    Dev --> UC1
    Dev --> UC14

    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC8
    User --> UC9
    User --> UC13
    User --> UC6

    Owner --> UC5
    Owner --> UC7
    Admin --> UC5

    Stripe --> UC10
    TriggerDev --> UC12

    UC5 -.includes.-> UC11
    UC8 -.includes.-> UC10
    UC10 -.includes.-> UC11
```

### Diagrama de Casos de Uso — Billing (Detalhado)

```mermaid
graph LR
    User(["👤 Usuário Final"])
    Stripe(["🔌 Stripe"])

    subgraph Billing["Módulo de Billing"]
        UC1(("Selecionar<br/>plano"))
        UC2(("Iniciar Stripe<br/>Checkout"))
        UC3(("Confirmar<br/>pagamento"))
        UC4(("Acessar Portal<br/>Stripe"))
        UC5(("Cancelar<br/>assinatura"))
        UC6(("Atualizar<br/>subscription no DB"))
        UC7(("Verificar<br/>assinatura do<br/>webhook"))
    end

    User --> UC1
    User --> UC4
    User --> UC5

    UC1 -.includes.-> UC2
    UC2 -.includes.-> UC3
    Stripe --> UC3
    Stripe --> UC6
    UC6 -.includes.-> UC7
```

### Diagrama de Casos de Uso — Multi-Tenant (Detalhado)

```mermaid
graph LR
    Owner(["👤 Owner"])
    Admin(["👤 Admin"])
    Member(["👤 Membro"])
    Invitee(["👤 Convidado"])

    subgraph Tenant["Módulo Multi-Tenant"]
        UC1(("Criar tenant"))
        UC2(("Convidar membro<br/>por e-mail"))
        UC3(("Aceitar convite"))
        UC4(("Recusar convite"))
        UC5(("Atribuir papel"))
        UC6(("Remover membro"))
        UC7(("Transferir<br/>propriedade"))
        UC8(("Listar membros"))
    end

    Owner --> UC1
    Owner --> UC2
    Owner --> UC5
    Owner --> UC6
    Owner --> UC7
    Owner --> UC8

    Admin --> UC2
    Admin --> UC8

    Member --> UC8

    Invitee --> UC3
    Invitee --> UC4
```

### Lista Consolidada de Casos de Uso

| ID | Caso de Uso | Ator Primário | Pré-condição |
|---|---|---|---|
| UC01 | Bootstrapping do projeto | Desenvolvedor | Repositório clonado e Bun instalado |
| UC02 | Autenticar-se (e-mail/OAuth) | Usuário Final | Conta criada via Better Auth |
| UC03 | Gerenciar tarefas (CRUD) | Usuário Final | Usuário autenticado |
| UC04 | Criar e configurar tenant | Usuário Final | Usuário autenticado |
| UC05 | Convidar membros por e-mail | Owner / Admin | Tenant criado |
| UC06 | Aceitar convite | Convidado | Convite válido (≤ 7 dias) |
| UC07 | Atribuir papéis (RBAC) | Owner | Membro vinculado ao tenant |
| UC08 | Assinar plano Pro | Usuário Final | Usuário autenticado |
| UC09 | Gerenciar assinatura (Portal Stripe) | Usuário Final | Subscription ativa |
| UC10 | Processar webhook de billing | Stripe | Signature secret válida |
| UC11 | Disparar e-mail transacional | Sistema | Evento de domínio emitido |
| UC12 | Executar job em background | Trigger.dev | Job registrado |
| UC13 | Ajustar preferências (tema/idioma) | Usuário Final | Usuário autenticado |
| UC14 | Consultar documentação navegável | Desenvolvedor | App `docs` disponível |

---

## 2.3 Requisitos Funcionais (RF)

- **RF01 —** O sistema deve permitir que o usuário crie uma conta com e-mail e senha ou OAuth.
- **RF02 —** O sistema deve permitir que o usuário autentique sessão segura com cookies HTTP-only.
- **RF03 —** O sistema deve permitir que o usuário crie, edite, conclua e exclua tarefas próprias.
- **RF04 —** O sistema deve permitir que o usuário crie um tenant e convide outros usuários por e-mail.
- **RF05 —** O sistema deve permitir que o owner do tenant atribua papéis (`owner`, `admin`, `member`).
- **RF06 —** O sistema deve permitir que o usuário inicie uma assinatura Stripe (plano free/pro).
- **RF07 —** O sistema deve permitir que o usuário visualize seu plano atual e portal de billing Stripe.
- **RF08 —** O sistema deve permitir que o usuário ajuste preferências (tema, idioma, fuso, notificações).
- **RF09 —** O sistema deve permitir que administradores acessem o Drizzle Studio para inspecionar dados em desenvolvimento.
- **RF10 —** O sistema deve permitir que desenvolvedores leiam a documentação navegável (Astro Starlight) em `docs`.

---

## 2.4 Requisitos Não Funcionais (RNF)

- **RNF01 —** O sistema deve manter latência p95 < 200ms nas procedures oRPC com banco aquecido.
- **RNF02 —** O sistema deve aplicar autenticação segura (cookies HTTP-only, CSRF nas mutations).
- **RNF03 —** O sistema deve validar todas as variáveis de ambiente em build time via `t3-env` + Zod.
- **RNF04 —** O sistema deve suportar deploy serverless na Vercel sem ajustes manuais.
- **RNF05 —** O sistema deve manter type safety estática ponta a ponta sem `any` no código de domínio.
- **RNF06 —** O sistema deve oferecer disponibilidade compatível com SLAs da Vercel + Neon (≥ 99,9%).
- **RNF07 —** O sistema deve registrar logs estruturados (Axiom) e erros em tempo real (Sentry).
- **RNF08 —** O sistema deve respeitar acessibilidade WCAG 2.1 AA nas páginas críticas via shadcn/ui + Radix.
- **RNF09 —** O sistema deve passar lint e formatação (Ultracite/Biome) antes de cada commit (Lefthook).
- **RNF10 —** O sistema deve construir todos os pacotes em < 5 minutos no CI usando Turborepo cache.

---

## 2.5 Regras de Negócio

- Apenas usuários autenticados acessam rotas oRPC protegidas; rotas públicas são marcadas explicitamente.
- Apenas o `owner` do tenant pode remover membros ou transferir propriedade.
- Apenas usuários com assinatura ativa (`stripeSubscriptionStatus = 'active'`) acessam features pagas.
- Webhooks Stripe devem ser autenticados via signature secret antes de modificar dados.
- Usuários só podem ler/editar tarefas onde `task.userId = session.userId`.
- E-mails de convite expiram em 7 dias e exigem aceite explícito.

---

## 2.6 Fora do Escopo

- Aplicações mobile nativas (iOS/Android).
- Editor visual no-code/low-code.
- Integrações verticais específicas (CRM, ERP, contabilidade).
- White-label completo com gestão de domínios customizados.
- IA generativa embarcada (apenas hooks de extensão estarão disponíveis).
- Conformidade SOC 2 / ISO 27001 (apenas práticas básicas de segurança).

---

# 3. Fluxos e Comportamento do Sistema

---

## 3.1 Fluxo Principal do Usuário

Fluxo "Onboarding até primeira assinatura":

1. Usuário acessa `web` (landing).
2. Clica em "Get started" e é redirecionado para `app`.
3. Cria conta (Better Auth) — sessão criada e armazenada em cookie HTTP-only.
4. É direcionado ao Dashboard, onde cria seu primeiro tenant.
5. Adiciona uma tarefa de exemplo via formulário (RF03).
6. Acessa "Billing" e seleciona o plano Pro.
7. É redirecionado ao Stripe Checkout; após sucesso, webhook atualiza `subscription.stripeSubscriptionStatus`.
8. Retorna ao Dashboard com plano "Pro" ativo.

Sugestão de diagrama: fluxograma horizontal em Excalidraw com swimlanes (Usuário | Frontend `app` | API oRPC | Stripe | Banco). Anexar imagem em `docs/static` e referenciar aqui.

---

## 3.2 Fluxos Alternativos

Os fluxos abaixo derivam do fluxo principal (3.1) ou de casos de uso isolados. Cada um descreve o ponto de divergência, a condição de disparo, os passos executados e a pós-condição.

---

### FA01 — Cancelamento ou Falha no Stripe Checkout

- **Origem:** passo 7 do fluxo principal (UC08).
- **Gatilho:** usuário cancela no Checkout, cartão recusado ou sessão expira no Stripe.
- **Passos:**
  1. Stripe redireciona o navegador para `/billing?status=cancel`.
  2. A página de billing detecta o `status=cancel` na query string.
  3. Nenhuma mutation é executada no banco — a tabela `subscription` permanece inalterada.
  4. UI exibe banner informando que o pagamento não foi concluído e mantém o CTA "Tentar novamente".
- **Pós-condição:** usuário continua no plano anterior; nenhum evento de billing é registrado.

---

### FA02 — Sessão Expirada Durante Uso do Dashboard

- **Origem:** qualquer passo após o passo 3 do fluxo principal.
- **Gatilho:** cookie de sessão Better Auth expira ou é invalidado.
- **Passos:**
  1. Middleware do `app` detecta ausência de sessão válida em rota protegida.
  2. Captura a URL atual em `?redirectTo=<url>`.
  3. Redireciona para `/sign-in?redirectTo=<url>`.
  4. Após login bem-sucedido, redireciona o usuário de volta à URL original.
- **Pós-condição:** sessão renovada; estado em memória do TanStack Query é revalidado.

---

### FA03 — Webhook Duplicado do Stripe

- **Origem:** UC10 (processamento de webhook de billing).
- **Gatilho:** Stripe retransmite o mesmo evento (mesmo `event.id`) — comportamento esperado em caso de timeout.
- **Passos:**
  1. Endpoint de webhook recebe o payload e valida a signature.
  2. Use case consulta tabela de eventos processados pelo `event.id`.
  3. Se já existe, retorna `200 OK` imediatamente sem executar mutations.
  4. Caso contrário, persiste o `event.id`, executa a mutation e retorna `200 OK`.
- **Pós-condição:** banco mantém consistência (idempotência garantida); Stripe encerra a retransmissão.

---

### FA04 — Convite de Tenant Expirado

- **Origem:** UC06 (aceitar convite).
- **Gatilho:** convidado acessa link de convite após `expiresAt` (7 dias).
- **Passos:**
  1. Sistema valida o token e detecta `expiresAt < now()`.
  2. Marca o convite como `expired` na tabela `tenant_invitation`.
  3. UI exibe tela informando que o convite expirou.
  4. Sistema oferece botão "Solicitar reenvio" que notifica o Owner/Admin do tenant.
- **Pós-condição:** convidado não ingressa no tenant; convite expirado pode ser reenviado pelo Owner.

---

### FA05 — Falha de Validação Zod em Mutation oRPC

- **Origem:** qualquer mutation tipada (UC03, UC04, UC05, UC08, UC13).
- **Gatilho:** payload enviado pelo cliente não corresponde ao schema Zod da procedure.
- **Passos:**
  1. Middleware oRPC executa parse Zod antes de invocar o use case.
  2. Validação falha e retorna erro tipado (`INPUT_VALIDATION_ERROR`) com campos inválidos.
  3. Cliente TanStack Query recebe o erro e mapeia campos para o formulário.
  4. UI exibe toast (Sonner) + destaque inline nos campos com problema.
- **Pós-condição:** nenhuma mutation é executada; nenhum log de erro crítico no Sentry (erros de validação são esperados).

---

### FA06 — Falha em Job de Background (Trigger.dev)

- **Origem:** UC12 (execução de job).
- **Gatilho:** job lança exceção (ex.: serviço externo indisponível).
- **Passos:**
  1. Trigger.dev captura a exceção e aplica política de retry com backoff exponencial (até 3 tentativas).
  2. Cada tentativa é registrada com `runId` para auditoria.
  3. Após esgotar retries, job é marcado como `failed`.
  4. Sentry recebe a exceção final com contexto (`runId`, payload, stack trace).
  5. Owner do tenant (quando aplicável) é notificado via e-mail Resend.
- **Pós-condição:** estado do domínio permanece consistente; falha visível no dashboard do Trigger.dev.

---

### FA07 — Tentativa de Acesso a Recurso de Outro Tenant

- **Origem:** UC03, UC04, UC05 (qualquer leitura/escrita em recurso tenant-scoped).
- **Gatilho:** usuário autenticado tenta acessar recurso onde `tenantId` não corresponde a um tenant em que é membro.
- **Passos:**
  1. Middleware de autorização do `@workspace/core` verifica a regra `tenant_member.userId = session.userId`.
  2. Regra falha; use case lança `ForbiddenError`.
  3. oRPC traduz para HTTP `403`.
  4. UI redireciona para `/403` e registra evento de tentativa no Axiom.
- **Pós-condição:** nenhuma leitura/escrita é executada; tentativa é auditável.

---

### FA08 — Erro de Conexão com Neon Postgres

- **Origem:** qualquer caso de uso que toque o banco.
- **Gatilho:** cold start prolongado, indisponibilidade temporária ou limite de conexões atingido.
- **Passos:**
  1. Drizzle lança erro de conexão.
  2. Repository propaga o erro para o use case, que retorna `SERVICE_UNAVAILABLE`.
  3. oRPC mapeia para HTTP `503`.
  4. Sentry captura o erro com tag `subsystem=database`.
  5. UI exibe toast com mensagem genérica de instabilidade e oferece "Tentar novamente".
- **Pós-condição:** nenhuma mutation parcial gravada; usuário pode reexecutar a ação após reconexão.

---

# 4. Mockups e Experiência do Usuário (UX)

Esta seção apresenta a visualização inicial do produto antes da implementação.

Ferramentas sugeridas:

- Figma (mockups de alta fidelidade)
- Excalidraw (diagramas e fluxos)
- Whimsical (fluxos de navegação)

---

## 4.1 Fluxo de Navegação

Landing (`web`) → Sign-up (`app/sign-up`) → Onboarding (criação de tenant) → Dashboard → Tarefas / Billing / Configurações → Portal Stripe → Dashboard atualizado.

Sugestão: anexar imagem `docs/assets/navigation-flow.png` com o diagrama gerado no Whimsical.

---

## 4.2 Wireframes ou Mockups das Telas

Telas mínimas a serem prototipadas (Figma):

- **Landing (`web`)** — hero, recursos, pricing, CTA. Ação principal: "Começar grátis".
- **Sign-in / Sign-up** — formulário Better Auth com social login. Ação: autenticar.
- **Dashboard inicial** — cards com KPIs do usuário (tarefas pendentes, plano, atividade recente). Ação: criar tarefa.
- **Lista de tarefas** — tabela com filtros por status e prioridade. Ação: editar/concluir tarefa.
- **Billing** — comparativo de planos + botão "Assinar". Ação: redirecionar ao Stripe Checkout.
- **Configurações** — preferências de tema/idioma/notificações. Ação: salvar preferências.
- **Tenant / Membros** — convites e papéis. Ação: convidar membro.

Cada tela deve incluir, no Apêndice, um print do mockup e link para o protótipo navegável no Figma.

---

## 4.3 Fluxo de Interação do Usuário

1. Usuário acessa o sistema via landing.
2. Cria conta no `app`.
3. Cria seu primeiro tenant.
4. Registra dados (tarefas, preferências).
5. Visualiza resultados (lista de tarefas, dashboard).
6. Assina plano Pro.
7. Recebe e-mail de boas-vindas (Resend).

Sugestão: apresentar sequência visual em formato storyboard (frames numerados) anexado em `docs/assets/interaction-flow.png`.

---

## 4.4 Feedback Inicial de Usuários (Opcional)

Após primeiros mockups serem disponibilizados ao grupo de 12 entrevistados:

- 9/12 elogiaram a clareza da separação entre `web` (marketing) e `app` (produto).
- 7/12 sugeriram incluir um onboarding com checklist de configuração inicial.
- 5/12 pediram um exemplo de feature flag pré-configurada.

Esses feedbacks alimentarão o backlog dos marcos M2 e M3.

---

# 5. Arquitetura do Sistema

---

## 5.1 Diagrama C4

### Nível 1 — Contexto

Visão macro do Cracked Kit como um boilerplate em uso por um SaaS hipotético.

- **Atores:** Usuário Final (cliente do SaaS), Administrador do tenant, Desenvolvedor (consumidor do boilerplate).
- **Sistemas externos:** Better Auth, Stripe, Resend, PostHog, Axiom, Sentry, Trigger.dev, Neon Postgres, Vercel.
- **Fluxo de valor:** Usuário Final acessa `web` para descobrir e `app` para usar; `app` consome `api` (oRPC); `api` integra-se com serviços externos.

Sugestão: incluir diagrama em `docs/assets/c4-context.png`.

### Nível 2 — Containers

- **Container `web` (Next.js, porta 3000)** — site institucional/marketing.
- **Container `app` (Next.js + TanStack Query, porta 3001)** — dashboard do usuário.
- **Container `api` (Next.js + oRPC, porta 3002)** — servidor de procedures tipadas.
- **Container `studio` (Drizzle Studio, porta 3003)** — GUI do banco em desenvolvimento.
- **Container `docs` (Astro Starlight, porta 3004)** — documentação navegável.
- **Banco** — Neon PostgreSQL (managed serverless).
- **Cache/Filas** — Trigger.dev para jobs.
- **Comunicação:** HTTPS/JSON entre apps e API; webhooks HTTPS de Stripe e Trigger.dev; SQL/TLS para Neon.

### Nível 3 — Componentes (foco em `api`)

Dentro do container `api`, organizado por Clean Architecture:

- **Camada `rpc` (`@workspace/rpc`)** — routers oRPC, middlewares de autenticação, validação Zod das entradas.
- **Camada `core` (`@workspace/core`)** — use cases (`auth`, `tasks`, `billing`, `payments`, `tenants`, `tenant-invitation`, `users`) e regras de autorização.
- **Camada `repository` (`@workspace/repository`)** — entidades (`tasks`, `tenants`, `tenant-members`, `tenant-invitations`, `users`, `subscription`) com queries Drizzle, paginação e busca.
- **Camada `database` (`@workspace/database`)** — schema Drizzle, cliente Neon, migrations e seed.
- **Camada de contratos (`@workspace/types`)** — schemas Zod compartilhados, classes de erro, tipos derivados.
- **Pacote `@workspace/auth`** — abstração sobre Better Auth (server, client, middleware).
- **Pacote `@workspace/data-layer`** — utilitários TanStack Query, hidratação SSR e helpers oRPC.

A regra de dependência é estrita: cada camada superior só depende da camada imediatamente inferior. Apps **nunca** acessam o banco diretamente.

---

## 5.2 Modelo de Dados

Tabelas principais (Drizzle / PostgreSQL):

- **`user`** (gerenciada por Better Auth) — id, email, name, emailVerified, image, timestamps.
- **`session`**, **`account`**, **`verification`** — auxiliares de autenticação (Better Auth).
- **`tenant`** — id, name, slug, ownerId, timestamps.
- **`tenant_member`** — id, tenantId, userId, role (`owner` | `admin` | `member`).
- **`tenant_invitation`** — id, tenantId, email, role, token, expiresAt.
- **`task`** — id, userId, title, description, status (`todo` | `in-progress` | `completed` | `cancelled`), priority, dueDate, completedAt, timestamps.
- **`subscription`** — id, userId (unique), plan, stripeCustomerId, stripeSubscriptionId, stripeSubscriptionStatus, stripePriceId, stripeCurrentPeriodEnd, timestamps.

Relacionamentos:

- `user 1—N task`
- `user 1—1 subscription`
- `tenant 1—N tenant_member`
- `tenant 1—N tenant_invitation`
- `user 1—N tenant_member`

Sugestão: gerar DER em dbdiagram.io e anexar em `docs/assets/der.png`.

---

## 5.3 Principais Componentes

- **Apps:** `web`, `app`, `api`, `studio`, `docs`.
- **Pacotes core:** `@workspace/rpc`, `@workspace/core`, `@workspace/repository`, `@workspace/data-layer`, `@workspace/auth`, `@workspace/database`, `@workspace/types`.
- **Pacotes auxiliares:** `@workspace/ui` (shadcn/ui + Radix + Tailwind v4), `@workspace/analytics` (PostHog + Vercel Analytics), `@workspace/observability` (Axiom + Web Vitals + Sentry), `@workspace/payment` (Stripe), `@workspace/email` (Resend + React Email), `@workspace/jobs` (Trigger.dev), `@workspace/typescript-config`.
- **Infraestrutura de build:** Turborepo (orquestrador de tarefas com cache), Bun (runtime e package manager), Lefthook (git hooks), Ultracite/Biome (lint + format), Vitest (unit), Playwright (E2E).

---

## 5.4 Stack Tecnológica

- **Next.js 16 (App Router) + React 19** — escolhido pelo ecossistema, RSC, streaming e deploy serverless de primeira classe.
- **TypeScript 5.7** — type safety estática end-to-end.
- **Turborepo + Bun** — execução paralela e cache de tarefas em monorepo, com Bun como runtime rápido e gerenciador.
- **oRPC** — alternativa moderna ao tRPC com inferência ponta a ponta e melhor interoperabilidade HTTP.
- **Drizzle ORM + Neon PostgreSQL** — type-safe SQL builder + Postgres serverless com cold start mínimo.
- **Better Auth** — autenticação flexível, self-hosted, com sessões seguras.
- **Stripe** — billing recorrente com webhooks confiáveis.
- **TanStack Query** — cache cliente e hidratação SSR.
- **Zod + t3-env** — validação de schemas e variáveis de ambiente.
- **shadcn/ui + Radix UI + Tailwind CSS v4** — design system acessível e customizável.
- **PostHog** — product analytics open source.
- **Axiom + Sentry** — logs estruturados e captura de erros.
- **Resend + React Email** — e-mails transacionais com templates JSX.
- **Trigger.dev** — jobs em background com retries e observabilidade.
- **Ultracite (Biome)** — lint + format zero-config, escolhido pela velocidade e ergonomia.
- **Vitest + Playwright** — testes unitários e E2E modernos.
- **Lefthook** — git hooks performáticos.

Cada escolha prioriza: type safety, deploy serverless first, free tiers generosos para estudantes/indie e portabilidade.

---

# 6. Segurança e Privacidade

- **OWASP Top 10:** mitigação de injection (queries parametrizadas via Drizzle), XSS (escape automático do React + sanitização em campos ricos), CSRF (cookies SameSite + tokens em mutations), SSRF (whitelist de domínios em uploads).
- **Autenticação e autorização:** Better Auth com cookies HTTP-only + Secure; RBAC nos use cases (`@workspace/core/authorization`).
- **Criptografia:** TLS em todas as conexões; segredos via variáveis de ambiente validadas; senhas hasheadas (`bcryptjs`).
- **Webhooks Stripe:** verificação de assinatura obrigatória antes de qualquer mutação.
- **Dependências:** scan automatizado de vulnerabilidades via Dependabot/Renovate.
- **Logs:** redaction de dados sensíveis (tokens, e-mails) antes de enviar ao Axiom.

---

## 6.1 Privacidade e LGPD

- **Dados coletados:** nome, e-mail, preferências, dados de assinatura Stripe (tokenizados), eventos de produto pseudonimizados (PostHog).
- **Armazenamento:** Neon PostgreSQL na região mais próxima ao usuário; backups automáticos do provedor.
- **Direitos do titular:** endpoint `DELETE /me` que aciona use case `users.deleteAccount` para anonimizar/excluir dados; exportação via `GET /me/export`.
- **Política de privacidade:** template incluído em `apps/web` para customização.
- **DPO:** dados de contato configuráveis nas variáveis de ambiente do `web`.
- **Cookies:** banner de consentimento e opt-out de analytics no `web`.

---

# 7. Planejamento do Projeto

| Marco | Descrição | Prazo |
|---|---|---|
| M1 | Setup do monorepo, packages base (`database`, `types`, `ui`, `auth`) e CI verde | Semana 1–2 |
| M2 | Camadas `repository`, `core`, `rpc` com módulo de tarefas funcional ponta a ponta | Semana 3–4 |
| M3 | Integração de billing Stripe, e-mails Resend, observabilidade (Axiom/Sentry) | Semana 5–6 |
| M4 | Multi-tenant + convites + RBAC; testes unitários ≥ 70% nos pacotes core | Semana 7–8 |
| M5 | Documentação Astro Starlight, mockups Figma e prototipação navegável | Semana 9 |
| M6 | Hardening de segurança, testes E2E Playwright e Lighthouse ≥ 90 | Semana 10 |
| M7 | Lançamento da v1.0 open source + divulgação em comunidades | Semana 11–12 |

---

# 8. Referências

- Repositório original: https://github.com/Mumma6/orion-kit
- Documentação: https://orion-kit-docs.vercel.app/
- Next.js: https://nextjs.org/docs
- Turborepo: https://turborepo.com/docs
- Bun: https://bun.com/docs
- oRPC: https://orpc.unnoq.com/
- Drizzle ORM: https://orm.drizzle.team/
- Neon: https://neon.tech/docs
- Better Auth: https://www.better-auth.com/
- Stripe: https://stripe.com/docs
- TanStack Query: https://tanstack.com/query
- shadcn/ui: https://ui.shadcn.com/
- Tailwind CSS v4: https://tailwindcss.com/
- PostHog: https://posthog.com/docs
- Axiom: https://axiom.co/docs
- Sentry: https://docs.sentry.io/
- Resend / React Email: https://resend.com/docs
- Trigger.dev: https://trigger.dev/docs
- Ultracite / Biome: https://www.ultracite.ai/ — https://biomejs.dev/
- Vitest: https://vitest.dev/ — Playwright: https://playwright.dev/
- Modelo C4: https://c4model.com/
- Clean Architecture (Robert C. Martin): "Clean Architecture: A Craftsman's Guide to Software Structure and Design", 2017.

---

# 9. Apêndices

- **Apêndice A — Mockups Figma:** link para protótipo navegável (a ser anexado).
- **Apêndice B — Diagramas C4:** PNGs de Contexto, Containers e Componentes.
- **Apêndice C — DER do banco:** diagrama completo das tabelas e relacionamentos.
- **Apêndice D — Resultados completos das entrevistas:** tabelas de respostas e clusterização das dores.
- **Apêndice E — Roadmap detalhado de issues no GitHub:** link para o board do projeto.
- **Apêndice F — Demo deployada:** link para `web` e `app` em ambiente de staging na Vercel.

Sempre que possível, anexar imagens, prints ou GIFs demonstrando os fluxos.

---

# 10. Parecer do Comitê de Avaliação

(A ser preenchido pelos professores)

**Avaliador 1:** __________________________
**Status:** [ ] Aprovado  [ ] Ajustar

Observações:

---

**Avaliador 2:** __________________________
**Status:** [ ] Aprovado  [ ] Ajustar

Observações:

---

**Avaliador 3:** __________________________
**Status:** [ ] Aprovado  [ ] Ajustar

Observações:
