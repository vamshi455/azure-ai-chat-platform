# Azure Deployment Plan (1 week)

Goal: move the chat app from a local mock to a production-style deployment on Azure with private networking, infrastructure as code, and automated delivery.

Status values: Not started, In progress, Done, Blocked.
Complexity: Low, Medium, High.

Types of work:

| Type | Meaning |
|------|---------|
| Local dev | Code and container work on your laptop, no Azure needed |
| Cloud infra | Creating and configuring Azure resources |
| Networking | Private network, name resolution, public entry point |
| Security | Secrets, identities, access restrictions, firewall |
| DevOps | Infrastructure as code and automated build and deploy |
| AI integration | Connecting the app to Azure OpenAI |

| Day | Milestone | Type of work | What we do | Result at end of day | Depends on | Complexity | Status |
|-----|-----------|--------------|------------|----------------------|------------|------------|--------|
| 1 | App is production ready | Local dev | Prepare the backend for production, add a health check, and package the backend as a container | Backend runs as a container on a laptop | None | Low | Not started |
| 2 | Full app runs in containers | Local dev, Security | Package the frontend as a container, run both containers together, and add basic security to the backend | Whole app runs locally in containers | Day 1 | Low | Not started |
| 3 | Azure foundation and network | Cloud infra, Networking | Set up the Azure account, resource group, private network, logging, image registry, secret store, and the private hosting environment | Azure is ready to receive the app | Day 2 (images to upload) | High | Not started |
| 4 | App deployed to Azure | Cloud infra, Security | Deploy backend and frontend into the private environment and connect secrets securely | App runs in Azure, reachable only privately | Day 3 | Medium | Not started |
| 5 | App is public and locked down | Networking, Security | Add a public front door and make the registry and secret store reachable only from inside the network | Users can reach the app from the internet, internals stay private | Day 4 | High | Not started |
| 6 | Infrastructure as code | DevOps (infra as code) | Describe every Azure resource in code and prove it by rebuilding the environment from scratch | Environment can be recreated on demand | Day 5 (everything must exist first to capture it) | High | Not started |
| 7 | Automation, real AI, hardening | DevOps (CI/CD), AI integration, Security | Automate build and deploy from GitHub, connect Azure OpenAI, add firewall and network rules, control outbound traffic | Merge to main deploys automatically, chat answers for real, security in place | Day 6 (automation deploys the code from Day 6) | High | Not started |

## Sequence and why it matters

- Days 1 and 2 need no Azure account and can be done offline. Everything after needs the containers from Day 2.
- Day 3 must be done in this order: network first, then the hosting environment. The environment is placed inside the network at creation and cannot be moved later.
- Day 5 depends on Day 4 because the front door and private endpoints must point at running apps to be tested.
- Day 6 comes after everything exists so the code describes a known working setup, then proves itself by rebuilding.
- Day 7 automation reuses the Day 6 code. The firewall and network rules come last because they are easiest to troubleshoot once deploys are automated.

## Backlog

| Item | Why | Depends on |
|------|-----|------------|
| Staging environment with approval step | Safe path to production | Day 7 |
| Custom domain with certificate | Real hostname | Day 5 |
| Gradual rollouts between versions | Safer releases | Day 7 |
| Advanced outbound filtering | Enterprise egress control | Day 7 |
| Private developer access | Debug without opening the network | Day 3 |

## Daily log

| Date | Day | Done | Blockers / learnings |
|------|-----|------|----------------------|
| | | | |
