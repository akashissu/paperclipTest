# Enterprise Omnichannel Marketing + Loyalty + Personalization + AI Concierge SaaS Blueprint

**Ticket:** PAP-307  
**Phase Owner:** The Architect  
**Phase Scope:** Planning and architecture only. No application implementation in this phase.  
**Repository Artifact:** `docs/ENTERPRISE_OMNICHANNEL_SAAS_BLUEPRINT.md`

---

## 1. Executive Summary

This document is the master implementation guide for an enterprise-grade, multi-tenant SaaS platform composed of four independently scalable modules:

1. **Omnichannel Marketing**
2. **Loyalty & Rewards Ledger**
3. **Advanced Personalization & Predictive UI**
4. **AI-Driven Concierge**

The recommended platform architecture is:

- **API-first, event-driven, multi-tenant microservices**
- **PostgreSQL-led operational data model**, with strong tenant isolation and auditable write paths
- **Kafka-based event backbone** for cross-module consistency and replayability
- **Redis** for low-latency cache, rate-limiting primitives, and ephemeral orchestration state
- **Kubernetes** as the primary production deployment target, with Docker Compose for local development
- **Object storage (S3-compatible)** for campaign assets, exports, model artifacts, and conversation attachments
- **OpenTelemetry + Prometheus + Grafana + Loki/Tempo** for observability
- **LLM provider abstraction** supporting OpenAI, Anthropic Claude, and Google Gemini
- **Brazil-ready integrations** including Pix, WhatsApp provider abstraction, Portuguese localization, and LGPD controls

### Recommended MVP shape

For MVP, do **not** build every feature from scratch. Compose proven infrastructure and open-source building blocks where they accelerate delivery, but keep the **system of record** for tenants, identities, ledgering, personalization APIs, and AI conversation governance in first-party services.

### Recommended core stack

- **Frontend / Admin Console:** Next.js + TypeScript + Tailwind + shadcn/ui
- **BFF / Edge API:** NestJS or Fastify-based TypeScript gateway
- **Microservices:** TypeScript/NestJS for most domain services; Python for ML/AI inference and feature pipelines where justified
- **Databases:** PostgreSQL 16+, Redis 7+, Kafka-compatible broker (Redpanda/Kafka)
- **Search / Analytics adjuncts:** ClickHouse for event analytics at scale; OpenSearch optional later
- **Vector DB:** Qdrant
- **Feature Store:** Feast
- **Experimentation / flags:** GrowthBook or Unleash (+ app-specific evaluation layer)
- **Workflow / orchestration:** Temporal for high-value long-running business flows, or lightweight internal workflow engine initially; Kafka for eventing either way
- **IaC:** Terraform + Helm
- **CI/CD:** GitHub Actions + container registry + Argo CD or Flux for GitOps

### Architectural posture

This blueprint favors:

- long-term maintainability over rapid but fragile coupling
- strong auditability and reconciliation for money/points/message delivery
- tenant-aware contracts from day one
- replaceable providers behind abstraction layers
- explicit human escalation pathways for AI interactions

---

## 2. Open-Source Ecosystem Research

> Notes:
> - Metrics below reflect live inspection at planning time and are approximate snapshots.
> - Some vendors use open-core or mixed licensing; verify exact deployment/commercial terms before adoption.
> - The requested `Zero Human Multiagents System User Guide.pdf` was not present under that exact filename in the sandbox. I extracted role/process guidance from the closest locally available Zero Human architecture/operations PDFs.

### 2.1 Omnichannel Marketing / Notification / Messaging Ecosystem

#### 2.1.1 Dittofeed
- **Repo:** https://github.com/dittofeed/dittofeed
- **Approx. stars:** 2.7k
- **Language:** TypeScript
- **License:** MIT for core; some advanced embedded/white-label capabilities described as licensed/private beta/open-core on project materials
- **Strengths:**
  - Built specifically for customer engagement journeys
  - Event-triggered campaigns, segmentation, templates, analytics
  - Strong developer ergonomics
  - Clear fit for lifecycle messaging and embedded admin experiences
- **Weaknesses / caveats:**
  - Multi-tenancy/white-label positioning appears partly outside fully open core
  - Would still need custom WhatsApp provider abstraction and enterprise data boundaries
- **Kubernetes readiness:** Reasonable; Helm evidence exists in ecosystem references
- **SaaS readiness:** Good conceptual fit, but licensing and tenancy boundaries require diligence
- **Recommendation:** Use as **reference architecture and possible accelerator**, not as the system-of-record for tenant orchestration.

#### 2.1.2 Laudspeaker
- **Repo:** https://github.com/laudspeaker/laudspeaker
- **Approx. stars:** 2.6k
- **Language:** TypeScript
- **License:** Mixed/open-core style; AGPL-3.0 references observed, plus enterprise licensing notes in public materials
- **Strengths:**
  - Product onboarding + customer engagement orientation
  - Campaigns, journeys, multiple outbound channels
  - Useful conceptual patterns for onboarding flows and triggered messaging
- **Weaknesses:**
  - License complexity for commercial SaaS embedding
  - Smaller ecosystem than Chatwoot/Novu
- **Kubernetes readiness:** Deployable, but less proven at very large enterprise footprint than larger projects
- **SaaS readiness:** Moderate; verify licensing carefully
- **Recommendation:** Good research input; not first choice as foundational dependency.

#### 2.1.3 Chatwoot
- **Repo:** https://github.com/chatwoot/chatwoot
- **Approx. stars:** 29k+
- **Language:** Ruby
- **License:** Mixed/open-core/commercial considerations; verify current terms before embedding in SaaS
- **Strengths:**
  - Mature omnichannel inbox and support desk
  - Strong inbox, support, agent workflows, human escalation pattern
  - Good fit for concierge handoff to human agents
  - Large community and active maintenance
- **Weaknesses:**
  - Better for support inbox than campaign automation backbone
  - Ruby stack may diverge from preferred TypeScript-first platform direction
- **Kubernetes readiness:** Good, with documented Helm/deployment patterns
- **SaaS readiness:** Strong operationally
- **Recommendation:** **Best candidate for human support/escalation console integration**, not primary campaign engine.

#### 2.1.4 Novu
- **Repo:** https://github.com/novuhq/novu
- **Approx. stars:** 38k+
- **Language:** TypeScript
- **License:** Open-core / enterprise folders noted publicly
- **Strengths:**
  - Strong unified notification API across email/SMS/push/chat/in-app
  - Good provider abstraction model
  - Digesting, workflows, preference center patterns
  - Excellent as infrastructure layer for multi-channel delivery abstractions
- **Weaknesses:**
  - Not a full marketing automation suite by itself
  - Open-core boundaries must be reviewed
- **Kubernetes readiness:** Strong
- **SaaS readiness:** Strong
- **Recommendation:** Use as **design reference** for notification abstraction; selectively adopt if licensing aligns, otherwise implement first-party orchestration layer inspired by its model.

#### 2.1.5 Mautic
- **Repo:** https://github.com/mautic/mautic
- **Approx. stars:** 9.6k+
- **Language:** PHP
- **License:** Historically GPL-family; verify current terms
- **Strengths:**
  - Deep traditional marketing automation capabilities
  - Campaigns, segments, emails, forms, contact management
  - Mature ecosystem
- **Weaknesses:**
  - Older architecture patterns
  - Less ideal for modern composable SaaS microservice embedding
  - Multi-tenant SaaS adaptation is non-trivial
- **Kubernetes readiness:** Deployable, but not the cleanest fit for modular SaaS architecture
- **Recommendation:** Valuable feature benchmark, not recommended as a platform core.

#### 2.1.6 Evolution API
- **Repo:** https://github.com/evolution-foundation/evolution-api
- **Approx. stars:** 8.2k+
- **Language:** TypeScript
- **License:** Verify current terms
- **Strengths:**
  - Popular open-source WhatsApp integration API pattern
  - Useful for sandboxing, prototyping, and broker abstraction ideas
- **Weaknesses:**
  - For enterprise production in Brazil, broker-backed official provider integrations are safer
  - Compliance and account durability concerns versus official business APIs
- **Recommendation:** Use as **reference and dev sandbox only**, not the default enterprise production channel strategy.

#### 2.1.7 Postal
- **Repo:** https://github.com/postalserver/postal
- **Strengths:** self-hostable email infrastructure
- **Weaknesses:** running email infra is operationally expensive and reputation-sensitive
- **Recommendation:** Prefer **SES / Postmark / Resend / SendGrid** instead of self-hosting email in MVP.

#### 2.1.8 NocoBase
- **Strengths:** internal operations tooling and low-code admin workflows
- **Recommendation:** Optional back-office accelerator, not core runtime.

### Omnichannel conclusion

**Recommended platform stance:**
- Build a **first-party Omnichannel Marketing service** around tenant-aware campaign, journey, scheduling, and delivery orchestration.
- Use patterns inspired by **Dittofeed + Novu**.
- Use **Chatwoot** as optional downstream human-support/handoff surface.
- Avoid coupling the core system-of-record to any single open-source marketing product.

---

### 2.2 Loyalty Systems Research

#### 2.2.1 Open Loyalty
- **Public product presence:** openloyalty.io / enterprise product known in market
- **Open-source repo visibility:** public repo footprint appears limited/unclear under current branding; due diligence required
- **Strengths:**
  - Mature loyalty domain model concepts: tiers, campaigns, wallets, rewards, customer actions
  - Good reference for program management and partner-facing reward models
- **Weaknesses:**
  - Current OSS/public-repo clarity is weak
  - Not ideal to depend on opaque/open-core boundaries for the accounting core
- **Recommendation:** Use as **domain reference**, not as required dependency.

#### 2.2.2 Build first-party immutable ledger
Open-source loyalty stacks are less mature than messaging stacks for enterprise SaaS needs. For points accounting, expiry, cashback, anti-fraud, and Pix-linked reconciliation, the strongest approach is:

- **first-party immutable ledger service**
- event-sourced adjustments
- explicit posting rules
- compensating entries rather than mutable balance rewrites

#### 2.2.3 Coupon / voucher alternatives
Open-source coupon engines exist, but most are e-commerce-centric and weak on financial-grade ledgering. Recommended approach:

- Build coupon/voucher issuance and redemption in the **Loyalty service**
- Use PostgreSQL consistency + Kafka domain events
- Support external voucher providers behind adapters later if needed

### Loyalty conclusion

**Recommended platform stance:**
- Treat loyalty as a **core proprietary domain service**, not a borrowed OSS module.
- Use open-source ideas for admin tooling, fraud checks, and analytics, but keep the ledger, expiry, redemption, and reconciliation logic first-party.

---

### 2.3 Personalization Systems Research

#### 2.3.1 AWS Personalize
- **Type:** Managed AWS service
- **Strengths:**
  - Strong recommendations/personalization managed service
  - Reduces custom ML infrastructure burden
  - Useful for product recommendations, ranking, next-best-action
- **Weaknesses:**
  - AWS lock-in and per-volume cost exposure
  - Less flexible for full cross-channel feature logic than a first-party platform
  - Not ideal as sole personalization brain for enterprise SaaS with custom scoring and tenant-specific controls
- **Recommendation:** Use as an optional accelerator for recommendation models, not the entire personalization architecture.

#### 2.3.2 Feast
- **Repo:** https://github.com/feast-dev/feast
- **Approx. stars:** 7k+
- **License:** Apache-2.0
- **Strengths:**
  - Best-in-class open-source feature store option
  - Supports offline/online feature serving patterns
  - Strong fit for behavioral scoring and model-serving features
- **Weaknesses:**
  - Adds ML platform complexity
  - Needs disciplined feature governance
- **Recommendation:** Use for **Phase 2+ personalization maturity**, not mandatory on day one.

#### 2.3.3 GrowthBook
- **Repo:** https://github.com/growthbook/growthbook
- **Approx. stars:** 7.7k+
- **Strengths:**
  - Experimentation, feature flags, A/B testing, stats workflows
  - Good fit for predictive UI rollouts and controlled experiments
- **Weaknesses:**
  - Not a full real-time profile or recommendation engine
- **Recommendation:** Strong candidate for experimentation layer.

#### 2.3.4 Unleash
- **Repo:** https://github.com/Unleash/unleash
- **Approx. stars:** 13k+
- **License:** Apache-2.0
- **Strengths:**
  - Mature feature management platform
  - Good rollout controls and environment governance
- **Weaknesses:**
  - Experimentation depth differs from GrowthBook
- **Recommendation:** Strong feature-flag option; combine with in-house targeting or GrowthBook if experimentation depth matters.

### Personalization conclusion

**Recommended platform stance:**
- Start with **event collection + profile store + rule-based segmentation + experimentation layer**.
- Add **feature store + model scoring** in subsequent phases.
- Keep the **personalization serving API** first-party.

---

### 2.4 AI Concierge Systems Research

#### 2.4.1 LangGraph
- **Repo:** https://github.com/langchain-ai/langgraph
- **Approx. stars:** 32k+
- **License:** MIT
- **Strengths:**
  - Durable, stateful agent orchestration
  - Human-in-the-loop, memory, long-running flows
  - Strong conceptual fit for concierge tool-calling workflows
- **Weaknesses:**
  - Requires governance; easy to over-engineer agent flows
- **Recommendation:** Strong orchestration candidate for concierge workflows.

#### 2.4.2 Qdrant
- **Repo:** https://github.com/qdrant/qdrant
- **Approx. stars:** 31k+
- **License:** Apache-2.0
- **Strengths:**
  - Production-grade vector DB
  - Good hybrid search options, Kubernetes fit, active ecosystem
- **Recommendation:** Preferred vector store for RAG and long-term semantic memory.

#### 2.4.3 Alternatives
- **pgvector**: great for MVP and modest workloads; attractive where operational simplicity matters
- **Weaviate / Milvus**: viable, but Qdrant is simpler to operationalize here
- **LlamaIndex / Haystack**: useful libraries, but architecture should avoid framework lock-in

### AI Concierge conclusion

**Recommended platform stance:**
- Build a **provider-agnostic AI Concierge service**.
- Use **Qdrant** for retrieval memory.
- Use **LangGraph-style orchestration** for tool usage and escalation.
- Keep prompt templates, safety policies, conversation state, and tool permissions first-party.

---

## 3. Zero-Human Multi-Agent Guide Extraction and Operating Model Synthesis

Based on the locally available Zero Human architecture/operations PDFs, the most relevant practices are:

### 3.1 Effective issue writing
- Write issues with **exact outcomes**, not vague goals.
- Include **execution constraints** explicitly (non-interactive, no destructive steps, branch rules, required outputs).
- Specify **deliverables and artifact paths**.
- Separate **planning work** from **implementation work**.
- For long chains, issue decomposition must identify role boundaries and handoffs.

### 3.2 Agent responsibilities
- **Architect:** architecture, scope analysis, decomposition, contracts, implementation order, infrastructure decisions
- **Grunt:** code implementation and integrations
- **Pedant:** test coverage, QA, validation, performance/security checks
- **Scribe:** docs, onboarding, runbooks, architecture docs, and only role permitted to push/create PRs per this ticket’s governance

### 3.3 Role workflow best practices
- Keep roles **deterministic and bounded**.
- Preserve **handoff artifacts** for the next role.
- Avoid conflating plan, build, test, and release in a single phase.
- Maintain terminal and artifact transparency for auditability.

### 3.4 Claude Skills usage
- Use skills to standardize recurring workflows rather than embedding those conventions ad hoc in every ticket.
- Skills should encode:
  - environment bootstrapping
  - repository inspection
  - issue decomposition
  - quality gates
  - documentation patterns

### 3.5 MCP usage
- MCP servers are most valuable when they narrow permissions and give role-scoped access to external systems.
- Agent roles should receive **only the MCP surfaces they need**.
- All write-capable MCP tools should be auditable.

### 3.6 Token/context management
- Keep context narrow and role-specific.
- Summarize long-running work between phases.
- Large implementation programs need issue-by-issue decomposition to prevent token bloat.

### 3.7 Secrets and API keys
- Use environment-based secret injection.
- Never rely on ad hoc credential persistence in home directories.
- Centralize secret ownership and rotation.

### 3.8 Repo and branch flow
- Work in isolated sandboxes.
- Preserve predictable branch naming.
- Separate implementation generation from PR/publish permissions.

### 3.9 Audit logging and context preservation
- Log execution traces, outputs, role transitions, and key decisions.
- Preserve high-value architecture decisions in repo docs, not only transient execution logs.

### 3.10 Implication for this program
For PAP-307 specifically:
- This architect phase should create **the master blueprint only**.
- Future tickets should reference this document and focus on narrow implementation slices.
- The roadmap should be granular enough that each issue can be owned by a single dominant role with clear Pedant and Scribe follow-through.

---

## 4. Architecture Decisions

### 4.1 Top-level architecture

```text
Clients / Channels
  - Admin Web App
  - Public APIs / SDKs
  - Web Widgets
  - WhatsApp / SMS / Email / Push / Human Agent Inbox

        ↓
API Gateway / BFF / Edge Auth
        ↓
Core Platform Services
  - Identity & Access
  - Tenant Management
  - Billing Readiness
  - Audit / Compliance
  - Notification / Webhook Infra
  - Files / Assets

        ↓
Domain Microservices
  - Omnichannel Marketing Service
  - Loyalty & Rewards Ledger Service
  - Personalization Service
  - AI Concierge Service

        ↓
Shared Platform Infrastructure
  - PostgreSQL
  - Kafka / Redpanda
  - Redis
  - Object Storage
  - Qdrant
  - ClickHouse (analytics)
  - OpenTelemetry stack
```

### 4.2 Architectural principles
- Every service is **tenant-aware**.
- Every externally observable action is **auditable**.
- Every provider dependency is behind an **adapter interface**.
- Financial and points-impacting state uses **immutable/event-style writes**.
- AI actions use **policy-controlled tools** with human escalation.
- Analytics and product experimentation are fed by the same event backbone.

### 4.3 Recommended service boundaries

#### Core platform services
1. **Gateway / BFF**
2. **Auth / Identity service**
3. **Tenant / Organization service**
4. **RBAC / Policy service**
5. **Audit service**
6. **Webhook dispatcher / consumer platform service**
7. **File / asset service**
8. **Billing integration service** (subscription readiness, not full ERP)

#### Domain services
1. **Marketing service**
2. **Loyalty service**
3. **Personalization service**
4. **AI Concierge service**

#### Supporting services
1. **Event ingestion / tracking service**
2. **Analytics pipeline service**
3. **Provider broker services** where needed (WhatsApp/email/SMS/push/Pix)

---

## 5. Service-by-Service Design

## 5.1 Core Platform

### 5.1.1 API Gateway
**Responsibilities**
- Public API entrypoint
- JWT validation and tenant resolution
- rate limiting / abuse controls
- request tracing and correlation IDs
- routing to microservices
- optional GraphQL aggregation or REST BFF composition

**Recommendation**
- Use **NestJS gateway** or **Kong/Envoy + thin BFF**
- Keep business logic out of the gateway

### 5.1.2 Auth Service
**Responsibilities**
- user identity
- organization membership
- SSO/SAML/OIDC readiness
- MFA
- service-to-service auth
- API key issuance for tenant integrations

**Recommendation**
- Use **Keycloak** or **Auth0/Clerk equivalent** if hosted; for open enterprise control, **Keycloak** is strongest
- For internal microservice auth: OIDC-issued JWT + mTLS in-cluster later

### 5.1.3 Tenant / Organization Service
**Responsibilities**
- tenant metadata
- plans / subscription placeholders
- tenant configuration
- branding / locale / timezone defaults
- channel/provider configuration references

### 5.1.4 RBAC / Policy Service
**Responsibilities**
- role definitions (tenant admin, marketer, support agent, loyalty manager, analyst, AI supervisor)
- fine-grained permissions
- policy evaluation for AI tools and sensitive operations

**Recommendation**
- Start with relational RBAC in PostgreSQL
- Introduce **OPA / Cedar-style policy engine** later if authorization complexity rises

### 5.1.5 Audit Service
**Responsibilities**
- append-only audit events
- config changes
- role/permission changes
- ledger-impacting actions
- customer data exports/deletions
- AI tool usage / escalation decisions

### 5.1.6 Background Jobs
**Responsibilities**
- retries
- scheduling
- campaign dispatch windows
- reward expiries
- model recomputation triggers
- data export generation

**Recommendation**
- Use **Temporal** for business-critical workflows
- Use **Kafka + worker consumers** for high-volume event processing
- Use **BullMQ / Redis-backed queues** only for low-criticality short jobs if needed

---

## 5.2 Module 1 — Omnichannel Marketing Service

### 5.2.1 Responsibilities
- campaign creation
- templates
- audience segments
- journeys / automation
- scheduling
- provider abstraction
- delivery status tracking
- webhook handling
- retries and DLQ
- channel analytics

### 5.2.2 Internal subdomains
- Campaigns
- Journeys
- Segments (shared with personalization, but operational campaign snapshots live here)
- Templates
- Dispatch jobs
- Delivery receipts
- Channel providers
- Webhook inbox

### 5.2.3 Database design (logical)
- `marketing_campaigns`
- `marketing_campaign_versions`
- `marketing_journeys`
- `marketing_journey_nodes`
- `marketing_templates`
- `marketing_template_versions`
- `marketing_segments`
- `marketing_segment_snapshots`
- `marketing_dispatches`
- `marketing_message_attempts`
- `marketing_delivery_events`
- `marketing_provider_configs`
- `marketing_webhook_events_raw`

All tenant-scoped.

### 5.2.4 Event flow
1. User or API creates campaign/journey.
2. Service validates tenant/channel constraints.
3. Segment resolution triggered via Personalization/Profile APIs or internal snapshot pipeline.
4. Dispatch tasks emitted to Kafka topic `marketing.dispatch.requested`.
5. Channel-specific workers consume and call provider adapters.
6. Provider receipts/webhooks land in webhook intake service.
7. Normalized status events published to `marketing.delivery.status.*`.
8. Analytics sink writes aggregates to ClickHouse.

### 5.2.5 Queue strategy
- Use Kafka topics for core events:
  - `marketing.dispatch.requested`
  - `marketing.dispatch.failed`
  - `marketing.delivery.status`
  - `marketing.webhook.received`
- Use retry topics with backoff for transient failures.
- Use DLQ for poison messages and malformed provider callbacks.

### 5.2.6 Scaling strategy
- Separate API pods from dispatch workers
- Horizontal scaling by partition key = `tenant_id` or `campaign_id`
- Provider worker pools isolated by channel to prevent SMS spikes from starving email or WhatsApp traffic

### 5.2.7 Provider abstraction
Channels:
- Email
- SMS
- Push
- WhatsApp
- Webhook/custom events

Each provider adapter must expose:
- `send(message)`
- `validateTemplate(...)`
- `mapDeliveryStatus(...)`
- `verifyWebhookSignature(...)`
- `normalizeInboundEvent(...)`

### 5.2.8 Recommended product stance
- Build first-party orchestration
- Integrate with **Meta WhatsApp Cloud API**, **Gupshup**, **Zenvia** via broker interface
- Email via SES/Postmark/Resend
- SMS via Zenvia/Twilio/Infobip depending region
- Push via FCM/APNs abstraction

---

## 5.3 Module 2 — Loyalty & Rewards Ledger Service

### 5.3.1 Responsibilities
- points accrual
- points redemption
- coupons / vouchers
- tier qualification
- cashback / wallet logic
- expiry policies
- anti-fraud scoring hooks
- partner integrations
- Pix-linked incentives and reconciliation

### 5.3.2 Key architectural requirement
**Immutable ledger**.
Balances are derived from postings, not overwritten directly.

### 5.3.3 Ledger model
Use double-entry-inspired event accounting:
- `points_ledger_accounts`
- `points_ledger_entries`
- `points_ledger_transactions`
- `points_balance_snapshots`
- `reward_catalog`
- `coupon_batches`
- `coupon_codes`
- `voucher_redemptions`
- `tier_programs`
- `tier_memberships`
- `expiry_policies`
- `fraud_signals`
- `partner_settlements`
- `pix_cashback_events`
- `reconciliation_runs`

### 5.3.4 Consistency approach
- PostgreSQL transaction boundary for write model
- outbox table for domain events
- Kafka publication from outbox processor
- idempotency keys on accrual/redemption APIs
- compensating entries for reversals/cancellations

### 5.3.5 Fraud prevention design
- risk score on redemption attempts
- velocity rules per customer/device/IP/account/merchant
- duplicate event detection
- abnormal earn/burn ratio checks
- optional hold state before high-risk redemptions settle
- manual review queue for suspicious actions

### 5.3.6 Expiry handling
- append expiry schedules at accrual time
- background job computes expiring lots
- issue `expire` ledger transactions rather than direct decrements
- configurable FIFO or policy-specific expiration semantics

### 5.3.7 Pix integration design
Use a provider abstraction for Pix:
- generate payment QR / copy-paste code
- receive Pix payment webhook
- reconcile settlement and refunds
- attach reward/cashback programs to completed Pix settlements

**Important:**
Pix should not be embedded directly into ledger logic. Instead:
1. Payment provider event arrives.
2. Reconciliation confirms settled state.
3. Loyalty policy engine grants reward based on confirmed settlement.
4. Ledger posts accrual or cashback wallet entry.

### 5.3.8 Scaling strategy
- isolate command API, policy engine, reconciliation workers, and fraud workers
- partition by `tenant_id` and `account_id`
- keep ledger tables partitioned by month or by tenant-volume thresholds

---

## 5.4 Module 3 — Advanced Personalization & Predictive UI Service

### 5.4.1 Responsibilities
- profile store
- event tracking ingestion
- segmentation
- recommendation serving
- experimentation support
- predictive UI decisions
- behavioral scoring
- feature pipelines

### 5.4.2 Architecture layers
1. **Event ingestion**
2. **Profile unification**
3. **Segmentation engine**
4. **Feature computation**
5. **Decisioning API**
6. **Experimentation and evaluation**

### 5.4.3 Data model
- `profiles`
- `profile_traits`
- `identity_links`
- `behavior_events`
- `segments`
- `segment_memberships`
- `feature_definitions`
- `feature_values_online`
- `recommendation_requests`
- `recommendation_results`
- `experiments`
- `experiment_variants`
- `experiment_assignments`
- `predictive_scores`

### 5.4.4 Streaming requirements
- all relevant product/channel/customer events published to Kafka
- stream consumers maintain near-real-time profile projections
- optional ClickHouse sink for analytics queries

### 5.4.5 Real-time vs batch tradeoffs
**Real-time**
- session context
- recent event counters
- current channel eligibility
- active experiment assignment
- on-page or in-conversation recommendations

**Batch**
- lifetime value scores
- churn risk
- next-best-offer models
- recommendation model retraining

### 5.4.6 Feature store architecture
- Start with simple PostgreSQL/Redis-backed online feature serving for MVP
- Introduce **Feast** when ML features need stronger offline/online consistency

### 5.4.7 Cost optimization
- avoid real-time model calls for every page render
- cache per-user decision bundles for short TTLs
- compute heavy scores in batch where feasible
- reserve low-latency paths for high-value placements only

### 5.4.8 Experimentation
- Use GrowthBook or Unleash for rollout control
- Keep assignment events in event bus for later attribution
- Personalization service remains source of recommendation payloads even when flags gate exposure

---

## 5.5 Module 4 — AI-Driven Concierge Service

### 5.5.1 Responsibilities
- customer-facing LLM chat
- WhatsApp AI assistant
- retrieval augmented generation (RAG)
- short-term and long-term memory
- loyalty-aware / profile-aware answers
- tool calling
- moderation and guardrails
- escalation to human agents

### 5.5.2 Core components
- Conversation API
- Session/context builder
- Provider abstraction layer
- Retrieval engine
- Tool registry
- Safety / moderation / policy engine
- Escalation router
- Analytics and cost tracker

### 5.5.3 Provider abstraction strategy
Support:
- OpenAI
- Anthropic Claude
- Google Gemini

Provider interface:
- `generateText()`
- `streamText()`
- `moderate()` or fallback safety path
- `embed()`
- `toolCall()` mapping
- token usage / cost normalization

### 5.5.4 Vector DB selection
**Preferred:** Qdrant  
**MVP fallback:** pgvector if operational simplicity is paramount

### 5.5.5 Conversation storage
- `ai_conversations`
- `ai_messages`
- `ai_tool_invocations`
- `ai_policy_decisions`
- `ai_escalations`
- `ai_memory_chunks`
- `ai_retrieval_queries`
- `ai_feedback_signals`

### 5.5.6 Context window strategy
Construct response context in layers:
1. system prompt / tenant policy
2. conversation summary
3. last N turns
4. customer profile snapshot
5. loyalty snapshot
6. relevant retrieved docs/FAQ/policies
7. tool outputs

Never dump full raw histories into the prompt window.

### 5.5.7 Prompt safety architecture
- input classification
- prompt injection detection heuristics
- tool allowlist per channel/role/tenant
- PII redaction where needed
- forbidden action policies (refunds, balance changes, exports) requiring explicit authenticated tool permissions or human approval

### 5.5.8 Human escalation
- AI identifies escalation need or confidence threshold breach
- creates structured escalation event
- routes to Chatwoot/internal inbox
- transfers conversation summary, customer state, loyalty context, and suggested next action

### 5.5.9 Token optimization
- summarize long conversations periodically
- cache embeddings and knowledge retrieval
- maintain reusable customer state snapshots
- use smaller models for classification/routing
- use premium models only for complex generative turns

---

## 6. Database Strategy

### 6.1 PostgreSQL as primary operational database
Use PostgreSQL for:
- auth-adjacent app metadata
- tenant configs
- campaign definitions
- immutable loyalty ledger
- profile metadata
- AI conversation metadata and summaries
- audit logs (or mirrored there before cold archive)

### 6.2 Tenant isolation model
Recommended hybrid model:

#### Phase 1: Shared cluster, shared database, shared schema, row-level tenant isolation
- every table carries `tenant_id`
- enforced through application service layer + optional PostgreSQL RLS for the highest-risk tables
- fastest to ship and operationally simplest

#### Phase 2+: Tiered isolation
- standard tenants: shared cluster
- premium / regulated tenants: dedicated schema or dedicated database
- strategic enterprise tenants: dedicated cluster if needed

This gives commercial flexibility without re-architecting the app.

### 6.3 Partitioning strategy
Partition high-volume tables:
- `behavior_events` by time (daily/monthly)
- `marketing_delivery_events` by time
- `audit_events` by time
- `points_ledger_entries` by time and/or tenant-volume threshold
- webhook event tables by time

### 6.4 Indexing strategy
Common composite indexes:
- `(tenant_id, created_at DESC)`
- `(tenant_id, customer_id, created_at DESC)`
- `(tenant_id, external_id)` unique where relevant
- `(tenant_id, status, scheduled_at)` for dispatch queues
- `(tenant_id, conversation_id, message_index)` for AI message retrieval
- `(tenant_id, account_id, effective_at)` for ledger derivation

### 6.5 Analytics storage
Operational PostgreSQL should not carry the full BI burden.
Use:
- **ClickHouse** for high-volume behavioral and delivery analytics
- optionally lake storage later for offline ML and compliance exports

---

## 7. Event-Driven Architecture

### 7.1 Kafka vs RabbitMQ vs SQS

#### Kafka / Redpanda
**Pros**
- high-throughput event streaming
- replayability
- durable retention
- excellent for analytics + domain event fanout
- strong fit for cross-service event backbone

**Cons**
- more operational complexity than simple queues

#### RabbitMQ
**Pros**
- good task queue semantics
- easier routing patterns for some workloads

**Cons**
- weaker event replay / stream-centric model
- less ideal as unified system event backbone for personalization + analytics + ledger side effects

#### SQS
**Pros**
- operationally simple in AWS
- reliable queueing

**Cons**
- weaker for multi-consumer replay/event sourcing style needs
- analytics/event platform patterns require extra components

### 7.2 Recommendation
- **Kafka / Redpanda** as primary event backbone
- optional **Temporal** for workflow/stateful orchestration
- avoid splitting event backbone responsibilities unless scale or org constraints demand it

### 7.3 Retry handling
- retry topics with exponential backoff
- poison-message detection
- DLQs per critical topic family
- alerting on DLQ thresholds

### 7.4 Idempotency
Every externally triggered write path must support idempotency keys:
- webhook ingestion
- campaign dispatch requests
- loyalty earn/redeem API calls
- payment/Pix callbacks
- AI tool side-effects

### 7.5 Webhook replay handling
- store raw payload + headers + verification result
- deduplicate by provider event id/hash
- allow manual replay from stored normalized event envelope

### 7.6 Saga orchestration
Use sagas where multiple services participate in a business process:
- reward on settled Pix payment
- AI concierge escalation + support ticket + outbound confirmation
- campaign publish + template validation + audience freeze
- coupon redemption + partner confirmation + ledger posting

Prefer orchestration for high-value flows; use choreography for simpler event fanout.

---

## 8. AI Architecture

### 8.1 Model routing strategy
Use a model router abstraction:
- **small model** for classification, tagging, guardrail prechecks
- **mid-tier model** for routine customer support
- **premium model** for complex concierge reasoning, summarization, recovery, and high-value interactions

### 8.2 Knowledge / RAG layers
- tenant knowledge base (FAQs, policies, catalogs, brand rules)
- customer context (profile, loyalty, recent actions)
- operational tools (order status, points balance, ticket lookup, campaign status where authorized)

### 8.3 Memory strategy
- short-term: current session context and rolling summary
- medium-term: recent conversation summaries per customer/channel
- long-term: opt-in preference memory and persistent relationship facts with tenant policy controls

### 8.4 Observability
Track:
- latency
- tokens in/out
- cost per turn
- provider/model used
- retrieval hit quality
- escalation rate
- hallucination / deflection / fallback events

### 8.5 Safety and moderation
- prompt scanning
- answer validation where tools return authoritative state
- tool-level policy checks
- safe fallback responses on uncertainty
- human escalation when action confidence is low

---

## 9. Brazil Localization Strategy

### 9.1 Payments — Pix
Architecture requirements:
- provider-agnostic Pix adapter layer
- payment intent generation
- QR and copy-paste code support
- incoming webhook verification
- settlement and refund reconciliation
- ledger-linked cashback/reward rules
- timezone-safe settlement windows in `America/Sao_Paulo`

Potential provider approach:
- abstraction over providers like Pagar.me, Mercado Pago, Adyen, Dock, Celcoin, or bank-native APIs depending enterprise context

### 9.2 WhatsApp providers
Support via broker abstraction:
- **Meta WhatsApp Cloud API** as preferred official baseline
- **Gupshup** for partner/distribution scenarios
- **Zenvia** for Brazil-centric enterprise messaging operations

Provider abstraction should normalize:
- template registration state
- send API
- delivery webhooks
- inbound message format
- media handling
- rate limit/backoff semantics

### 9.3 Localization
- First-class **Portuguese (pt-BR)** support in UI, templates, AI prompts, and knowledge assets
- locale-aware formatting for:
  - phone numbers
  - CPF/CNPJ masking/validation where needed
  - BRL currency
  - Brazilian date/time formatting
- store timestamps in UTC, render in tenant/user timezone

### 9.4 LGPD compliance considerations
- consent records per purpose/channel
- data minimization
- explainable data access and export logs
- right-to-delete / right-to-anonymize workflows
- documented processor/subprocessor mapping
- retention policies per data class

---

## 10. MCP Server Strategy

### 10.1 Filesystem MCP
**Why:** safe file access and structured repo operations  
**Primary users:** Architect, Grunt, Pedant, Scribe  
**Permissions:** repo/worktree-scoped only  
**Security:** forbid host-global secrets and home-directory roaming

### 10.2 GitHub MCP
**Why:** issues, PR context, checks, comments, releases  
**Primary users:** Architect (read), Pedant (read/checks), Scribe (write/publish)  
**Permissions:**
- Architect: read-only
- Grunt: read-only or no direct publish privileges
- Pedant: read/check-run visibility
- Scribe: write PR metadata and docs comments

### 10.3 PostgreSQL MCP
**Why:** schema introspection, safe query access, tenant-safe debugging  
**Primary users:** Architect, Grunt, Pedant  
**Permissions:**
- non-production by default
- read-only in staging/prod except tightly controlled break-glass accounts

### 10.4 Memory MCP
**Why:** preserve architectural decisions, issue context, and run summaries  
**Primary users:** all roles  
**Security:** separate org/project memory from customer data

### 10.5 Slack MCP
**Why:** notify engineering/ops, escalate blocked runs, route review summaries  
**Primary users:** Scribe, Pedant, optional Architect  
**Security:** post only to approved channels; no broad DM permissions by default

### 10.6 Custom WhatsApp MCP
**Why:** safe testing and inspection of WhatsApp provider adapters without exposing raw credentials directly to every agent  
**Primary users:** Grunt, Pedant  
**Security:** limited to sandbox/test tenants; outbound production sends require stricter gating

### 10.7 Custom Loyalty MCP
**Why:** inspect ledger snapshots, simulate accrual/redemption, verify reconciliation  
**Primary users:** Grunt, Pedant, Architect (read-only)  
**Security:** block mutable production operations except controlled test tenants

### 10.8 Recommendation
Adopt MCP as a **permission boundary and audit mechanism**, not just a convenience layer.

---

## 11. Claude Skills Strategy

### 11.1 Recommended skill assignments

#### Architect
- `architecture-reviewer`
- `system-design-planner`
- `roadmap-decomposer`
- `infra-strategist`

**Why:** service boundaries, tradeoff analysis, issue decomposition, contract planning

#### Grunt
- `senior-dev`
- `backend-integrator`
- `frontend-builder`
- `api-contract-implementer`
- `infra-implementer`

**Why:** execution speed with consistent patterns

#### Pedant
- `qa-automation`
- `performance-reviewer`
- `security-reviewer`
- `integration-validator`

**Why:** test rigor, non-functional validation, production hardening

#### Scribe
- `onboarding-writer`
- `api-doc-writer`
- `runbook-author`
- `release-summarizer`

**Why:** documentation quality, handoff clarity, PR narrative consistency

### 11.2 Workflow mapping
- Architect opens blueprint and contracts
- Grunt implements one thin slice at a time from issue spec
- Pedant validates acceptance criteria and non-functional behaviors
- Scribe updates docs/runbooks and manages branch/PR publication

### 11.3 Productivity gains
- reduced repeated prompt scaffolding
- more consistent issue quality
- lower token waste from re-explaining role expectations
- easier onboarding of new agents/roles

---

## 12. Security Strategy

### 12.1 Authentication and JWT strategy
- OIDC-based auth
- short-lived access tokens
- refresh tokens in secure flows only
- service-to-service JWT with audience scoping
- support enterprise SSO/SAML

### 12.2 OAuth / API key strategy
- tenant-scoped API keys for ingestion and outbound integrations
- rotateable keys with usage metadata
- hashed-at-rest storage
- separate signing/verifying secrets by environment

### 12.3 Tenant isolation
- strict `tenant_id` scoping everywhere
- authorization checks at service boundary
- optional PostgreSQL RLS for high-risk tables
- encrypted secrets per tenant/provider configuration

### 12.4 Secret rotation
- AWS Secrets Manager / HashiCorp Vault / Doppler class solution
- no plaintext long-lived secrets in repos or images
- rotation cadence for provider credentials and DB users

### 12.5 Audit logs
Capture:
- auth events
- admin changes
- policy changes
- exports/deletions
- reward ledger postings and reversals
- AI tool calls and escalations
- provider config changes

### 12.6 Rate limiting and abuse prevention
- per-IP, per-user, per-tenant limits
- channel-specific quotas
- provider circuit breakers
- anomaly detection for messaging abuse, coupon abuse, and AI spam

### 12.7 Prompt injection protections
- retrieval content labeling
- instruction/data separation
- tool invocation policies
- deny sensitive tool use from untrusted retrieved content alone
- require structured confirmation or internal policy checks for high-impact actions

### 12.8 LGPD security posture
- classify personal vs sensitive personal data
- minimize storage duration
- provide export/delete tooling
- encryption in transit and at rest
- processor/subprocessor inventory

---

## 13. Infrastructure Strategy

### 13.1 Local development architecture
- Docker Compose with:
  - PostgreSQL
  - Redis
  - Redpanda/Kafka
  - Qdrant
  - MailHog or local email catcher
  - MinIO for S3-compatible storage
  - optional ClickHouse
- Individual services runnable with hot reload
- seeded dev tenant fixtures

### 13.2 Docker strategy
- one container per service
- multi-stage builds
- distroless/slim production images
- no secrets baked into images

### 13.3 Kubernetes strategy
Deploy on Kubernetes for production due to:
- independent service scaling
- workload segregation (APIs, workers, AI, stream processors)
- mature observability ecosystem
- easier multi-tenant SaaS operations than bespoke ECS composition once system grows

### 13.4 ECS vs Kubernetes comparison

#### ECS
- simpler initial ops on AWS
- faster for small teams early
- less platform overhead

#### Kubernetes
- stronger ecosystem for service mesh, operators, Kafka, Qdrant, ClickHouse, GitOps
- more portable across cloud/on-prem enterprise needs
- better long-term fit for modular enterprise SaaS

### Recommendation
- If shipping extremely fast with tiny team: ECS is acceptable for prototype
- For this blueprint’s enterprise trajectory: **choose Kubernetes**

### 13.5 Multi-environment setup
- **dev**: shared internal environment, synthetic/test providers
- **staging**: production-like infra, test tenant set, provider sandboxes
- **prod**: HA, autoscaling, isolated secrets, DR policies

### 13.6 Tenant isolation strategies in infra
- shared cluster initially
- namespace segregation for internal platform components by environment
- optional dedicated node pools / isolated deployments for premium AI or regulated tenants

### 13.7 Secrets management
- External secrets operator + cloud secret manager
- no raw `.env` sync process in production architecture

### 13.8 Autoscaling strategy
- HPA on CPU/memory and queue lag metrics
- worker autoscaling on Kafka lag / Temporal task queue depth
- separate autoscaling policies by service class

---

## 14. DevOps Strategy

### 14.1 CI/CD pipeline
GitHub Actions should run:
- lint
- typecheck
- unit tests
- integration tests
- contract tests
- security scans (dependency/container/secret)
- build images
- publish signed images
- deploy to staging automatically
- gated promotion to production

### 14.2 GitHub Actions structure
- reusable workflows
- matrix testing where needed
- path filters for service-local changes
- preview environments for frontend/admin changes

### 14.3 Deployment strategy
- GitOps via Argo CD preferred
- Helm charts per service
- versioned config and environment overlays
- progressive rollout / canary for gateway and AI services

### 14.4 Observability stack
- OpenTelemetry instrumentation everywhere
- Prometheus for metrics
- Grafana dashboards
- Loki for logs
- Tempo or Jaeger for traces
- Sentry for application exceptions

### 14.5 Backup / DR
- PostgreSQL PITR
- object storage versioning
- Qdrant backup schedule
- Kafka retention and cluster durability planning
- tested restore runbooks

---

## 15. Cost Optimization Strategy

### 15.1 Messaging
- tiered provider routing
- quiet-hour and rate-control batching
- digest notifications where appropriate
- tenant-level quotas and cost dashboards

### 15.2 AI
- model routing by task complexity
- summarization and context compression
- retrieval cache
- response caching for deterministic FAQ flows
- batch embedding jobs

### 15.3 Data
- keep hot operational tables lean
- move heavy analytics to ClickHouse
- lifecycle/archive old raw events to object storage

### 15.4 Infrastructure
- autoscale workers on queue lag
- reserve high-memory AI nodes only where necessary
- keep Qdrant and ClickHouse clusters right-sized and multi-tiered

---

## 16. Environment Configuration

### 16.1 Naming conventions
Use:
- `APP_*` for global app settings
- `AUTH_*` for auth
- `DB_*` for primary PostgreSQL
- `REDIS_*`
- `KAFKA_*`
- `S3_*`
- `OPENAI_*`, `ANTHROPIC_*`, `GEMINI_*`
- `AWS_PERSONALIZE_*`
- `WHATSAPP_*`, `GUPSHUP_*`, `ZENVIA_*`, `META_WA_*`
- `PIX_*`
- `LOYALTY_*`

### 16.2 Required environment variable families

#### Core
- `APP_ENV`
- `APP_REGION`
- `APP_BASE_URL`
- `APP_DEFAULT_TIMEZONE`
- `APP_DEFAULT_LOCALE`

#### Auth
- `AUTH_ISSUER_URL`
- `AUTH_AUDIENCE`
- `AUTH_JWT_PUBLIC_KEY`
- `AUTH_JWT_PRIVATE_KEY` (where applicable)
- `AUTH_SESSION_SECRET`

#### PostgreSQL
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_SSL_MODE`

#### Redis
- `REDIS_URL`
- `REDIS_TLS_ENABLED`

#### Kafka / Redpanda
- `KAFKA_BROKERS`
- `KAFKA_CLIENT_ID`
- `KAFKA_USERNAME`
- `KAFKA_PASSWORD`
- `KAFKA_SSL_ENABLED`

#### Object storage
- `S3_ENDPOINT`
- `S3_BUCKET_ASSETS`
- `S3_BUCKET_EXPORTS`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`
- `S3_REGION`

#### OpenAI
- `OPENAI_API_KEY`
- `OPENAI_MODEL_DEFAULT`
- `OPENAI_EMBEDDING_MODEL`

#### Anthropic / Claude
- `ANTHROPIC_API_KEY`
- `ANTHROPIC_MODEL_DEFAULT`

#### Gemini
- `GEMINI_API_KEY`
- `GEMINI_MODEL_DEFAULT`

#### AWS Personalize
- `AWS_PERSONALIZE_REGION`
- `AWS_PERSONALIZE_CAMPAIGN_ARN`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

#### WhatsApp / Meta
- `META_WA_PHONE_NUMBER_ID`
- `META_WA_ACCESS_TOKEN`
- `META_WA_VERIFY_TOKEN`
- `META_WA_APP_SECRET`

#### Gupshup
- `GUPSHUP_APP_NAME`
- `GUPSHUP_API_KEY`
- `GUPSHUP_APP_ID`

#### Zenvia
- `ZENVIA_API_TOKEN`
- `ZENVIA_INSTANCE_ID`

#### Pix provider
- `PIX_PROVIDER`
- `PIX_API_BASE_URL`
- `PIX_CLIENT_ID`
- `PIX_CLIENT_SECRET`
- `PIX_WEBHOOK_SECRET`
- `PIX_CERT_PATH` or external secret reference

#### Loyalty / voucher provider integration
- `LOYALTY_PROVIDER_MODE`
- `LOYALTY_WEBHOOK_SECRET`
- `VOUCHER_PROVIDER_API_KEY` (if external provider added later)

### 16.3 Secret management recommendations
- all secrets from secret manager, not plain env files in production
- least privilege IAM per workload
- rotate provider credentials quarterly or on incident

---

## 17. Detailed Issue-by-Issue Roadmap

> Model: Architect plans, Grunt implements, Pedant validates, Scribe documents/publishes.  
> Only The Scribe pushes branches or creates PRs.

### Phase A — Platform Foundations

#### Issue A1 — Bootstrap Monorepo and Service Skeletons
- **Goal:** Establish repo structure, shared libraries, base tooling
- **Assigned agent:** Grunt
- **Dependencies:** This blueprint
- **Technical scope:** workspace layout, package management, service folders, shared types, lint/test/build config
- **Environment variables:** core only
- **APIs/services required:** none
- **Acceptance criteria:** builds locally, all service skeletons compile, CI baseline passes
- **Expected PR outputs:** monorepo scaffold + docs update
- **Testing requirements:** lint, typecheck, smoke build

#### Issue A2 — Auth, Tenant, RBAC Foundation
- **Assigned agent:** Grunt
- **Dependencies:** A1
- **Scope:** tenant model, organization model, roles, membership APIs, auth integration
- **Env:** `AUTH_*`, `DB_*`
- **Acceptance:** JWT auth works, tenant context resolved, role enforcement for sample endpoints
- **Testing:** unit + integration + auth negative cases

#### Issue A3 — Audit Logging Foundation
- **Assigned agent:** Grunt
- **Dependencies:** A2
- **Scope:** append-only audit model, middleware/hooks, admin event capture
- **Acceptance:** all admin mutations generate audit records
- **Testing:** integration tests + tamper resistance validation

#### Issue A4 — Event Backbone Setup
- **Assigned agent:** Grunt
- **Dependencies:** A1
- **Scope:** Kafka/Redpanda infra, topic registry, producer/consumer libs, outbox pattern
- **Acceptance:** sample publish/consume + retry + DLQ flow
- **Testing:** integration and failure-path tests

#### Issue A5 — Observability Baseline
- **Assigned agent:** Grunt
- **Dependencies:** A1
- **Scope:** OpenTelemetry, structured logs, trace IDs, Prometheus metrics, dashboards stub
- **Acceptance:** traces/logs/metrics visible for gateway and one service
- **Testing:** smoke telemetry validation

### Phase B — Omnichannel Marketing

#### Issue B1 — Channel Provider Abstraction Contracts
- **Assigned agent:** Architect
- **Dependencies:** A2, A4
- **Scope:** interfaces for email/SMS/push/WhatsApp, delivery status normalization, webhook verification contracts
- **Acceptance:** approved ADR + interface contracts
- **Testing:** n/a design artifact

#### Issue B2 — Marketing Domain Schema + CRUD APIs
- **Assigned agent:** Grunt
- **Dependencies:** B1
- **Scope:** campaigns, templates, journeys, segments metadata
- **Acceptance:** admin CRUD flows functional
- **Testing:** API integration and schema migration tests

#### Issue B3 — Dispatch Pipeline Workers
- **Assigned agent:** Grunt
- **Dependencies:** B2, A4
- **Scope:** dispatch requests, scheduling, provider worker framework, retries/DLQ
- **Acceptance:** test campaign dispatch flows through queue successfully
- **Testing:** queue integration, retry semantics

#### Issue B4 — WhatsApp Broker Integrations (Meta, Gupshup, Zenvia)
- **Assigned agent:** Grunt
- **Dependencies:** B1, B3
- **Scope:** adapters and webhook handlers
- **Env:** `META_WA_*`, `GUPSHUP_*`, `ZENVIA_*`
- **Acceptance:** normalized inbound/outbound events for all three providers
- **Testing:** provider sandbox contract tests

#### Issue B5 — Delivery Analytics Pipeline
- **Assigned agent:** Grunt
- **Dependencies:** B3, A5
- **Scope:** status events, ClickHouse sink, dashboard queries
- **Acceptance:** campaign delivery metrics available by channel and tenant
- **Testing:** analytics correctness tests

#### Issue B6 — Marketing QA Hardening
- **Assigned agent:** Pedant
- **Dependencies:** B2-B5
- **Scope:** reliability, webhook replay tests, rate-limit tests, noisy-neighbor checks
- **Acceptance:** signed QA report and blocking issues filed if needed
- **Testing:** load + failure injection + replay tests

### Phase C — Loyalty & Rewards Ledger

#### Issue C1 — Ledger Domain Contract and Posting Rules
- **Assigned agent:** Architect
- **Dependencies:** A2, A4
- **Scope:** transaction model, entry rules, reversal semantics, idempotency contract
- **Acceptance:** approved ADR + posting examples
- **Testing:** n/a design artifact

#### Issue C2 — Loyalty Ledger Core Implementation
- **Assigned agent:** Grunt
- **Dependencies:** C1
- **Scope:** accounts, transactions, entries, balance projections
- **Acceptance:** immutable ledger with accrual/redeem/reverse APIs
- **Testing:** accounting invariants + race-condition tests

#### Issue C3 — Tiering, Expiry, Coupon/Voucher Engine
- **Assigned agent:** Grunt
- **Dependencies:** C2
- **Scope:** tiers, expiry lots, coupon issuance/redemption
- **Acceptance:** policies configurable and auditable
- **Testing:** date/time expiry and edge-case tests

#### Issue C4 — Fraud and Risk Controls
- **Assigned agent:** Grunt
- **Dependencies:** C2
- **Scope:** velocity rules, manual review queue, anomaly flags
- **Acceptance:** suspicious redemptions can be held/reviewed
- **Testing:** simulation of abuse patterns

#### Issue C5 — Pix Rewards and Reconciliation
- **Assigned agent:** Grunt
- **Dependencies:** C2, A4
- **Scope:** Pix provider adapters, settlement intake, reward trigger, reconciliation reports
- **Env:** `PIX_*`
- **Acceptance:** settled Pix events generate correct cashback/reward postings
- **Testing:** webhook idempotency + reconciliation correctness

#### Issue C6 — Loyalty QA / Pedant Review
- **Assigned agent:** Pedant
- **Dependencies:** C2-C5
- **Scope:** consistency, fraud bypass checks, accounting edge cases
- **Acceptance:** signed validation report
- **Testing:** invariant/property tests + reconciliation replay tests

### Phase D — Personalization & Predictive UI

#### Issue D1 — Event Tracking Specification and SDK Contracts
- **Assigned agent:** Architect
- **Dependencies:** A4
- **Scope:** event taxonomy, identity resolution rules, client/server SDK contracts
- **Acceptance:** approved event spec and SDK contract doc

#### Issue D2 — Event Ingestion + Profile Store
- **Assigned agent:** Grunt
- **Dependencies:** D1, A2, A4
- **Scope:** ingestion APIs, profile tables, identity linking, Kafka emission
- **Acceptance:** events ingested and profile projections maintained
- **Testing:** ingestion throughput + identity merge tests

#### Issue D3 — Segmentation Engine
- **Assigned agent:** Grunt
- **Dependencies:** D2
- **Scope:** rule evaluation, saved segments, membership materialization
- **Acceptance:** tenant admins can define and evaluate segments
- **Testing:** deterministic membership tests

#### Issue D4 — Experimentation / Feature Flag Integration
- **Assigned agent:** Grunt
- **Dependencies:** D2
- **Scope:** GrowthBook or Unleash integration, assignment tracking, exposure events
- **Acceptance:** controlled rollout and assignment capture functioning
- **Testing:** assignment consistency tests

#### Issue D5 — Recommendation and Decisioning API
- **Assigned agent:** Grunt
- **Dependencies:** D2-D4
- **Scope:** rule-based recommendations first, model hook points second
- **Acceptance:** personalization API returns context-aware decisions within latency budget
- **Testing:** latency + correctness + fallback tests

#### Issue D6 — Feature Store / ML Maturity Layer
- **Assigned agent:** Grunt
- **Dependencies:** D5
- **Scope:** Feast integration, online feature serving, batch pipelines
- **Acceptance:** at least one predictive score served consistently
- **Testing:** offline/online feature parity tests

#### Issue D7 — Personalization QA
- **Assigned agent:** Pedant
- **Dependencies:** D2-D6
- **Scope:** profile leakage, latency, assignment drift, segmentation accuracy
- **Acceptance:** signed QA report
- **Testing:** tenant isolation + performance tests

### Phase E — AI Concierge

#### Issue E1 — AI Safety and Tool Permission Contract
- **Assigned agent:** Architect
- **Dependencies:** A2, A3
- **Scope:** tool policy model, safety classes, escalation contract, model routing policy
- **Acceptance:** approved policy document and tool matrix

#### Issue E2 — Conversation Service + Provider Abstraction
- **Assigned agent:** Grunt
- **Dependencies:** E1
- **Scope:** conversations, messages, provider adapter layer, usage tracking
- **Env:** `OPENAI_*`, `ANTHROPIC_*`, `GEMINI_*`
- **Acceptance:** multi-provider chat works via unified API
- **Testing:** provider abstraction contract tests

#### Issue E3 — RAG and Vector Retrieval Layer
- **Assigned agent:** Grunt
- **Dependencies:** E2
- **Scope:** Qdrant, document ingestion, retrieval APIs, tenant KB boundaries
- **Acceptance:** tenant knowledge retrieval works and stays isolated
- **Testing:** retrieval quality + isolation tests

#### Issue E4 — Concierge Tools: Loyalty/Profile/Order/Ticket Context
- **Assigned agent:** Grunt
- **Dependencies:** E2, C2, D2
- **Scope:** safe tool interfaces, structured outputs, policy enforcement
- **Acceptance:** concierge can answer with customer-aware and loyalty-aware context
- **Testing:** authorization and tool abuse tests

#### Issue E5 — WhatsApp AI Assistant + Human Escalation
- **Assigned agent:** Grunt
- **Dependencies:** E2-E4, B4
- **Scope:** channel adapter, escalation to Chatwoot/support queue, summary handoff
- **Acceptance:** WhatsApp assistant can escalate with structured context
- **Testing:** end-to-end conversation tests

#### Issue E6 — AI Cost, Quality, and Safety QA
- **Assigned agent:** Pedant
- **Dependencies:** E2-E5
- **Scope:** prompt injection testing, hallucination checks, cost regression, latency review
- **Acceptance:** signed safety/QA report
- **Testing:** adversarial prompts + scenario suites

### Phase F — Platform Hardening and Enterprise Readiness

#### Issue F1 — Billing Readiness and Subscription Enforcement
- **Assigned agent:** Grunt
- **Dependencies:** A2
- **Scope:** plans, quota enforcement, usage metering hooks
- **Acceptance:** tenant plans can gate module usage and quotas
- **Testing:** quota and upgrade/downgrade tests

#### Issue F2 — Data Retention, Export, and Deletion Workflows (LGPD)
- **Assigned agent:** Grunt
- **Dependencies:** A3, C2, D2, E2
- **Scope:** export/delete/anonymize flows, legal hold exceptions
- **Acceptance:** audited privacy workflows complete
- **Testing:** policy and workflow tests

#### Issue F3 — DR, Backup, and Restore Validation
- **Assigned agent:** Pedant
- **Dependencies:** infra complete
- **Scope:** runbook validation, restore drills
- **Acceptance:** tested restore evidence exists
- **Testing:** restore simulations

#### Issue F4 — Enterprise Docs and Runbooks
- **Assigned agent:** Scribe
- **Dependencies:** all prior major phases
- **Scope:** setup guide, ops runbooks, API docs, onboarding docs, architecture diagrams
- **Acceptance:** docs support new engineer onboarding and production ops
- **Testing:** doc walkthrough validation

#### Issue F5 — Release / PR Publication
- **Assigned agent:** Scribe only
- **Dependencies:** role-specific implementation/testing outputs from prior tickets
- **Scope:** curate summary, changelog, PR, reviewer guidance
- **Acceptance:** PR created with complete summary and checklists
- **Testing:** n/a

---

## 18. Recommended MVP

### 18.1 What to ship first
1. Tenant/auth/RBAC/audit foundations
2. Omnichannel campaign + template + provider abstraction with WhatsApp/email/SMS minimal support
3. Loyalty immutable points ledger with accrual/redemption/expiry
4. Personalization profile/event ingestion + rules-based segments
5. AI concierge with RAG, customer context, and human escalation

### 18.2 What to defer
- complex ML ranking models
- multi-region active-active infra
- enterprise tenant dedicated clusters
- deeply custom workflow DSLs if Temporal/basic orchestration covers needs
- self-hosted email infrastructure

---

## 19. Enterprise Scaling Path

### Stage 1 — MVP SaaS
- shared cluster
- shared DB with row-scoped tenancy
- rule-based personalization
- RAG concierge

### Stage 2 — Growth SaaS
- ClickHouse analytics
- Feast feature store
- advanced experimentation
- premium tenant quotas and workload isolation

### Stage 3 — Enterprise-grade platform
- dedicated tenant isolation options
- advanced compliance workflows
- active-active regional strategy
- model governance and evaluation pipeline
- marketplace/partner ecosystem

---

## 20. Risks and Mitigations

### Risk: Over-adopting OSS products and inheriting license/operational drag
**Mitigation:** keep OSS in accelerator/reference roles; keep core records first-party.

### Risk: Weak tenant isolation causing data leakage
**Mitigation:** tenant-aware contracts from day one, integration tests for isolation, optional RLS.

### Risk: Loyalty inconsistency under concurrent writes
**Mitigation:** immutable ledger + outbox + idempotency + invariant testing.

### Risk: AI hallucinations or unsafe actions
**Mitigation:** tool gating, retrieval grounding, policy engine, human escalation.

### Risk: Messaging cost blowout
**Mitigation:** quotas, routing rules, digests, analytics, tenant cost dashboards.

### Risk: Brazil-specific provider complexity
**Mitigation:** broker abstraction; start with minimal provider set; normalize webhooks centrally.

### Risk: Platform complexity too early
**Mitigation:** phase delivery; keep MVP thin; adopt Feast/ClickHouse/Temporal progressively where needed.

---

## 21. Handoff to Next Role

### What exists now
- This blueprint defines architecture, infrastructure strategy, MCP strategy, Claude Skills strategy, Brazil localization approach, security posture, and issue roadmap.

### What the Grunt should do next
1. Implement **Phase A / A1** first unless the program manager reprioritizes.
2. Preserve this blueprint as the source of truth for service boundaries.
3. Create ADRs only when deviating from a recommendation here.

### What the Pedant should enforce later
- tenant isolation tests
- ledger invariants
- webhook replay/idempotency
- AI safety regressions
- cost and latency guardrails

### What the Scribe should eventually own
- setup docs
- architecture visuals
- runbooks
- API documentation
- PR creation and final publication workflow

---

## 22. Final Recommendations Snapshot

### Recommended final architectural choices
- **Runtime:** Kubernetes
- **Primary language:** TypeScript
- **AI/ML adjunct language:** Python where justified
- **Primary DB:** PostgreSQL
- **Cache:** Redis
- **Event backbone:** Kafka / Redpanda
- **Analytics:** ClickHouse
- **Vector DB:** Qdrant
- **Feature store:** Feast
- **Experimentation:** GrowthBook or Unleash
- **Auth:** Keycloak or equivalent enterprise IdP
- **Observability:** OpenTelemetry + Prometheus + Grafana + Loki + Tempo
- **WhatsApp strategy:** official provider abstraction over Meta/Gupshup/Zenvia
- **Payments strategy:** Pix provider abstraction with reconciliation before loyalty posting

### Strongest architectural opinion
Do **not** outsource your core system of record to a marketing suite, loyalty suite, or AI framework. Use open source and vendor services strategically, but keep the tenant model, ledger truth, personalization serving contracts, and AI policy/tooling under first-party control.

---

**End of Architect phase artifact.**
