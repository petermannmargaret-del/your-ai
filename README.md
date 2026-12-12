# YOUR AI

A small web app with its own chat interface and a server-side connection to the OpenAI Responses API.

## What is included

- A standalone chat interface
- Multi-turn conversation context
- Chat history saved in the browser
- Server-side API key handling (the key is never sent to the browser)
- Optional built-in web search tool
- Clear status when the AI engine is not configured

## Run it

1. Install Node.js 20 or newer.
2. Unzip this project and open a terminal in the `your-ai` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Put your OpenAI API key in `.env` as `OPENAI_API_KEY=...`.
6. Run `npm start`.
7. Open `http://localhost:3000`.

The API key must stay on the server. Never paste it into `public/` files, browser JavaScript, or a public repository.

## Model and billing

The default model is set by `OPENAI_MODEL` in `.env` (default: `gpt-6.2-sol`). Change it to a model available to your API project if needed. API usage is billed separately from a ChatGPT subscription. The app does not get access to ChatGPT's private internal processing or account plan.

## Deploy

Deploy the Node app to a trusted host that supports environment variables. Set `OPENAI_API_KEY`, `OPENAI_MODEL`, and optionally `PORT` in the host's server environment. Do not commit `.env`.

## Important limitation

This is a real app codebase, but it is not hosted or connected to an API key by the generator. It becomes live after you configure the key and run/deploy the server.
