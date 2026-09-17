# Azure Deployment Plan (1 week)

Goal: take this app from a local mock to a production-style deployment on Azure Container Apps with private networking, infrastructure as code, and CI/CD.

Status values: Not started, In progress, Done, Blocked.

## Day 1: Production-ready code and API container

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 1.1 | Add build and start scripts to the API | API runs from compiled output | Not started |
| 1.2 | Move all config to environment variables | No hardcoded settings in code | Not started |
| 1.3 | Add a health endpoint to the API | Azure can probe the API | Not started |
| 1.4 | Write the API Dockerfile | API runs as a container locally | Not started |
| 1.5 | Commit Day 1 | | Not started |

## Day 2: Web container, compose, hardening

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 2.1 | Write the web Dockerfile with nginx | Web runs as a container locally | Not started |
| 2.2 | Configure nginx to proxy API calls | Frontend reaches API without Vite | Not started |
| 2.3 | Add docker compose for both services | Full app runs locally in containers | Not started |
| 2.4 | Harden the API (CORS, limits, rate limiting, logging) | API is safe to expose | Not started |
| 2.5 | Commit Day 2 | | Not started |

## Day 3: Azure foundation and networking

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 3.1 | Install Azure CLI, sign in, create resource group | Place to put resources | Not started |
| 3.2 | Create virtual network and subnets | Private network ready | Not started |
| 3.3 | Create Log Analytics and Application Insights | Logs and telemetry have a home | Not started |
| 3.4 | Create container registry and push both images | Images stored in Azure | Not started |
| 3.5 | Create internal Container Apps environment | Private runtime for the apps | Not started |
| 3.6 | Create private DNS zone for the environment | App hostnames resolve inside the network | Not started |
| 3.7 | Create Key Vault | Place for secrets | Not started |
| 3.8 | Record resource names, commit Day 3 | | Not started |

## Day 4: Deploy container apps

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 4.1 | Deploy the API container app (internal only) | API running in Azure, not public | Not started |
| 4.2 | Deploy the web container app | Web reachable inside the network | Not started |
| 4.3 | Connect a secret from Key Vault to the API | Secrets flow via identity, not keys | Not started |
| 4.4 | Commit Day 4 | | Not started |

## Day 5: Public entry and private endpoints

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 5.1 | Add Azure Front Door in front of the environment | App reachable from the internet | Not started |
| 5.2 | Add private endpoint for Key Vault, disable public access | Key Vault only reachable privately | Not started |
| 5.3 | Add private endpoint for container registry, disable public access | Registry only reachable privately | Not started |
| 5.4 | Commit Day 5 | | Not started |

## Day 6: Infrastructure as code

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 6.1 | Write Bicep for networking | Network reproducible from code | Not started |
| 6.2 | Write Bicep for platform services | Registry, logging, vault, environment from code | Not started |
| 6.3 | Write Bicep for the container apps | Apps deployable from code | Not started |
| 6.4 | Write Bicep for Front Door | Entry point from code | Not started |
| 6.5 | Compose everything and verify no drift | Code matches what exists | Not started |
| 6.6 | Delete and recreate everything from code | Proven reproducible | Not started |
| 6.7 | Commit Day 6 | | Not started |

## Day 7: CI/CD, real AI, hardening

| # | Task | Outcome | Status |
|---|------|---------|--------|
| 7.1 | Connect GitHub to Azure without stored secrets | Pipelines can deploy safely | Not started |
| 7.2 | Add CI workflow on pull requests | Every PR is built and checked | Not started |
| 7.3 | Add deploy workflow on merge to main | Merge to main deploys automatically | Not started |
| 7.4 | Add Azure OpenAI and replace the mock reply | Chat answers for real | Not started |
| 7.5 | Add web application firewall | Public entry protected | Not started |
| 7.6 | Add network security groups | Only expected traffic allowed | Not started |
| 7.7 | Add outbound NAT gateway | Fixed outbound IP, controlled egress | Not started |
| 7.8 | Enable scale to zero on dev, commit Day 7 | Low idle cost | Not started |

## Backlog

| Task | Outcome |
|------|---------|
| Staging environment with approval gate | Safe path to production |
| Custom domain and TLS | Real hostname |
| Traffic splitting between revisions | Safe rollouts |
| Azure Firewall for egress filtering | Enterprise-grade egress control |
| Bastion or VPN for developer access | Private debugging access |

## Resource inventory

| Resource | Name |
|----------|------|
| Resource group | |
| Virtual network | |
| Container registry | |
| Log Analytics | |
| Container Apps environment | |
| Private DNS zone | |
| Key Vault | |
| Front Door | |

## Daily log

| Date | Day | Done | Blockers / learnings |
|------|-----|------|----------------------|
| | | | |
