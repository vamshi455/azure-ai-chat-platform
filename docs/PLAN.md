# Azure Deployment Plan (1 week)

Goal: take this repo from local mock app to a production-style deployment on Azure Container Apps with private networking, IaC, and CI/CD.

Legend: `[ ]` not started, `[~]` in progress, `[x]` done. Update the status column and the checkboxes as you go. Each task has a "Done when" check. Do not move on until it passes.

## Status board

| Day | Theme | Status | Notes |
|-----|-------|--------|-------|
| 1 | Production-ready code + API container | [ ] | |
| 2 | Web container + compose + hardening | [ ] | |
| 3 | Azure foundation + networking | [ ] | |
| 4 | Container Apps deploy (internal) | [ ] | |
| 5 | Front Door + private endpoints | [ ] | |
| 6 | Bicep (infra as code) | [ ] | |
| 7 | CI/CD + real AI + WAF/NSG/egress | [ ] | |

## Day 1: Production-ready code and API container (~3h)

- [ ] 1.1 API: add `build` (tsc to `dist/`) and `start` (`node dist/server.js`) scripts.
  Done when: `npm run build && npm start` works.
- [ ] 1.2 API: read `PORT` from env, default 3001. No hardcoded config anywhere.
- [ ] 1.3 API: add `GET /health` returning `{ "status": "ok" }`.
- [ ] 1.4 API: multi-stage Dockerfile (`node:20-alpine`), non-root user, `.dockerignore`.
  Done when: `docker build -t aichat-api ./api && docker run -p 3001:3001 aichat-api` answers `/health` and `/api/chat`.
- [ ] 1.5 Commit: `Day 1: API build scripts, health endpoint, Dockerfile`.

## Day 2: Web container, compose, hardening (~3h)

- [ ] 2.1 Web: multi-stage Dockerfile. Build stage Vite, serve stage `nginx:alpine`.
- [ ] 2.2 Web: `nginx.conf` serving `dist/` and proxying `/api/` to `http://api:3001`. Add `.dockerignore`.
  Done when: image builds and serves the React page on port 80.
- [ ] 2.3 Root `docker-compose.yml` with `api` and `web` on one network.
  Done when: `docker compose up --build` gives a working chat at http://localhost through nginx.
- [ ] 2.4 API hardening: CORS, JSON body size limit, rate limiter, structured JSON logging.
  Done when: compose still works and logs are JSON lines.
- [ ] 2.5 Commit: `Day 2: web Dockerfile, nginx, compose, API hardening`.

## Day 3: Azure foundation and networking (~3h)

Naming convention: `<type>-aichat-<env>-<region>`, e.g. `rg-aichat-dev-eastus`.

- [ ] 3.1 Install Azure CLI, `az login`, set subscription. Create `rg-aichat-dev-eastus`.
- [ ] 3.2 VNet `vnet-aichat-dev` `10.0.0.0/16` with subnets:
  - `snet-aca` `10.0.0.0/23`, delegated to `Microsoft.App/environments`
  - `snet-privateendpoints` `10.0.2.0/24`
  - `snet-appgw` `10.0.3.0/24` (reserved, unused for now)
  Done when: `az network vnet subnet list` shows all three.
- [ ] 3.3 Log Analytics workspace + Application Insights.
- [ ] 3.4 ACR `acraichatdev` (Premium SKU, needed for private endpoint later). Push both images with `az acr build`, tag = git SHA.
  Done when: `az acr repository list` shows `aichat-api` and `aichat-web`.
- [ ] 3.5 Container Apps Environment, `internal: true`, on `snet-aca`, attached to Log Analytics.
  Done when: environment shows a static private IP.
- [ ] 3.6 Private DNS zone named after the environment default domain, linked to VNet, wildcard `*` A record -> environment static IP.
- [ ] 3.7 Key Vault `kv-aichat-dev` (public for now, locked down on Day 5).
- [ ] 3.8 Record every resource name in this file under "Resource inventory" below. Commit: `Day 3: Azure foundation and VNet`.

## Day 4: Deploy container apps (~3h)

- [ ] 4.1 API container app: internal ingress, port 3001, `/health` liveness + readiness probes, system-assigned managed identity with `AcrPull` on ACR, min replicas 1.
  Done when: revision healthy, logs visible in Log Analytics.
- [ ] 4.2 Web container app: ingress external (to the internal env), port 80, nginx upstream = API internal FQDN (pass via env var / config).
  Done when: from a container console or Cloud Shell in the VNet, `curl` to the web FQDN returns React HTML and `/api/chat` round-trips.
- [ ] 4.3 Wire a dummy secret from Key Vault into the API via managed identity (`Key Vault Secrets User`) and a secret reference.
  Done when: API logs the secret's length on startup (never the value).
- [ ] 4.4 Commit: `Day 4: container apps deployed`.

## Day 5: Public entry and private endpoints (~3h)

- [ ] 5.1 Azure Front Door Premium with Private Link origin to the Container Apps Environment. Approve the private endpoint connection.
  Done when: Front Door hostname serves the chat in a browser and a message round-trips.
- [ ] 5.2 Private endpoint for Key Vault in `snet-privateendpoints` + `privatelink.vaultcore.azure.net` zone. Disable public access.
  Done when: API still reads the secret after a restart.
- [ ] 5.3 Private endpoint for ACR + `privatelink.azurecr.io` zone. Disable public access.
  Done when: a new revision still pulls successfully.
- [ ] 5.4 Commit: `Day 5: Front Door and private endpoints`.

## Day 6: Infrastructure as Code with Bicep (~4h)

- [ ] 6.1 `infra/modules/network.bicep`: VNet, subnets, private DNS zones.
- [ ] 6.2 `infra/modules/platform.bicep`: Log Analytics, App Insights, ACR, Key Vault, environment, private endpoints.
- [ ] 6.3 `infra/modules/apps.bicep`: both container apps, image tag as parameter.
- [ ] 6.4 `infra/modules/frontdoor.bicep`.
- [ ] 6.5 `infra/main.bicep` + `infra/dev.bicepparam`.
  Done when: `az deployment group what-if` against the existing RG shows no changes.
- [ ] 6.6 Delete the resource group and recreate from `main.bicep`.
  Done when: Front Door URL works again from a clean deploy.
- [ ] 6.7 Commit: `Day 6: Bicep infrastructure`.

## Day 7: CI/CD, real AI, hardening (~4h)

- [ ] 7.1 GitHub OIDC: app registration + federated credential, no stored secrets.
- [ ] 7.2 `.github/workflows/ci.yml` on PR: typecheck, build, docker build both images.
  Done when: a PR shows green checks.
- [ ] 7.3 `.github/workflows/deploy.yml` on merge to main: `az acr build` with SHA tag, Bicep deploy, update image tags.
  Done when: changing the mock reply text shows up at the Front Door URL with no manual steps.
- [ ] 7.4 Azure OpenAI resource with private endpoint. API identity gets `Cognitive Services OpenAI User`. Replace mock reply with a real call using identity auth.
  Done when: chat answers for real.
- [ ] 7.5 WAF policy on Front Door, detection mode, OWASP rule set + rate limit rule.
- [ ] 7.6 NSGs on each subnet allowing only expected flows.
- [ ] 7.7 NAT Gateway on `snet-aca`.
  Done when: API outbound IP equals the NAT Gateway IP.
- [ ] 7.8 Scale-to-zero on dev. Commit: `Day 7: CI/CD, Azure OpenAI, WAF, NSG, NAT`.

## Backlog (after week 1)

- [ ] Staging environment param file + approval gate in deploy workflow
- [ ] Custom domain + managed TLS on Front Door
- [ ] Traffic splitting between revisions
- [ ] Azure Firewall instead of NAT Gateway for FQDN egress filtering
- [ ] Bastion / VPN for private developer access

## Resource inventory

Fill in as resources are created.

| Resource | Name | Notes |
|----------|------|-------|
| Resource group | | |
| VNet | | |
| ACR | | |
| Log Analytics | | |
| Container Apps Env | | static IP: |
| Private DNS (env) | | |
| Key Vault | | |
| Front Door | | |

## Daily log

| Date | Day | What got done | Blockers / learnings |
|------|-----|---------------|----------------------|
| | | | |
