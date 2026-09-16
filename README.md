# Azure AI Chat Platform

A full-stack AI chat application built step by step: a React + TypeScript frontend, a Node/Express API, and (coming next) Azure infrastructure and deployment.

**Current stage:** local mock backend. No database, no auth, no cloud, no real AI yet. The API echoes a mock reply so the frontend can be built and tested in isolation.

```
azure-ai-chat-platform/
  api/   Express + TypeScript mock chat API (port 3001)
  web/   React + TypeScript + Vite frontend (port 5173)
```

## Setup

You need Node.js 18 or newer. Open two terminals.

Terminal 1 (backend):

```bash
cd api
npm install
npm run dev
```

Terminal 2 (frontend):

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

The API itself is at http://localhost:3001/api/chat (POST only). Try it directly:

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"hello"}'
```

## How a message flows

1. You type in the textarea and press Enter or click Send.
2. `App.tsx` adds your message to state, sets `isLoading` to true, and calls `sendMessage()` in `api.ts`.
3. `api.ts` does `fetch("/api/chat")` with a JSON body.
4. The Vite dev server sees `/api` and proxies the request to `http://localhost:3001` (see `vite.config.ts`).
5. `server.ts` validates the body, waits 800 ms, and responds with `{ "reply": "..." }`.
6. `api.ts` parses the JSON and returns the reply string.
7. `App.tsx` appends the assistant message and sets `isLoading` back to false.

If anything fails, `App.tsx` catches the error and shows it above the form.

## Terminology

- **Component**: a function that returns UI (JSX). `App` in `web/src/App.tsx`.
- **State**: data a component remembers; changing it re-renders. The `useState` calls in `App`.
- **Event handler**: a function that runs on a user action. `handleSubmit`, `handleKeyDown`.
- **API**: the contract between frontend and backend. Here, one endpoint.
- **Endpoint**: one URL + HTTP method. `POST /api/chat` in `api/src/server.ts`.
- **JSON**: the text format both sides exchange. `JSON.stringify` / `response.json()`.
- **async/await**: write code that waits for slow work in a straight line. `submitMessage`, `sendMessage`.
- **Loading state**: `isLoading` drives "Thinking…" and disables the button.
- **Error state**: `error` holds a message to show when the request fails.
- **Render**: React calling `App()` and updating the page to match the returned JSX.
- **Proxy**: the Vite dev server forwarding `/api/*` to Express so React never hardcodes a port.
