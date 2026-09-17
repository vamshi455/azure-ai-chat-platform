# Azure Deployment Plan (1 week)

Goal: move the chat app from a local mock to a production-style deployment on Azure with private networking, infrastructure as code, and automated delivery.

Status values: Not started, In progress, Done, Blocked.

| Day | Milestone | What we do | Result at end of day | Status |
|-----|-----------|------------|----------------------|--------|
| 1 | App is production ready | Prepare the backend for production, add a health check, and package the backend as a container | Backend runs as a container on a laptop | Not started |
| 2 | Full app runs in containers | Package the frontend as a container, run both containers together, and add basic security to the backend | Whole app runs locally in containers | Not started |
| 3 | Azure foundation and network | Set up the Azure account, resource group, private network, logging, image registry, secret store, and the private hosting environment | Azure is ready to receive the app | Not started |
| 4 | App deployed to Azure | Deploy backend and frontend into the private environment and connect secrets securely | App runs in Azure, reachable only privately | Not started |
| 5 | App is public and locked down | Add a public front door and make the registry and secret store reachable only from inside the network | Users can reach the app from the internet, internals stay private | Not started |
| 6 | Infrastructure as code | Describe every Azure resource in code and prove it by rebuilding the environment from scratch | Environment can be recreated on demand | Not started |
| 7 | Automation, real AI, hardening | Automate build and deploy from GitHub, connect Azure OpenAI, add firewall and network rules, control outbound traffic | Merge to main deploys automatically, chat answers for real, security in place | Not started |

## Backlog

| Item | Why |
|------|-----|
| Staging environment with approval step | Safe path to production |
| Custom domain with certificate | Real hostname |
| Gradual rollouts between versions | Safer releases |
| Advanced outbound filtering | Enterprise egress control |
| Private developer access | Debug without opening the network |

## Daily log

| Date | Day | Done | Blockers / learnings |
|------|-----|------|----------------------|
| | | | |
