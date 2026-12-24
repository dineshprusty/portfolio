# Portfolio — MERN + AI

A responsive developer portfolio built with React, Express, Node.js, and MongoDB. The interface uses React Three Fiber/Three.js for its hero object, GSAP ScrollTrigger for section reveals, and Framer Motion for transitions.

## Requirements

- Node.js 20.19+ (or 22+)
- MongoDB (local or hosted)
- An OpenAI-compatible chat-completions API key to enable AI responses

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `MONGODB_URI` and `LLM_API_KEY` in `.env`. The AI provider settings can be changed with `LLM_BASE_URL` and `LLM_MODEL`.
3. Install dependencies with `npm install`.
4. Start the frontend and API with `npm run dev`.
5. Open `http://localhost:5173`.

The API listens on port 5000 by default. Vite proxies `/api` requests to it. The API does not start without MongoDB configuration; this is intentional so contact messages and chat history are not silently discarded. Chat history is retained for 90 days. Contact submissions are stored in MongoDB and are not emailed; configure a mail delivery provider before using the form as a production inbox.

## Personalize before launch

- Update social links and replace the clearly labeled concept cards with verified projects when ready.
- The three work cards are labeled **Concept / Demo** and link to generic GitHub pages; replace their content, previews, and links with your own verified projects.
- Update the description and Open Graph metadata in `index.html`.
- Set `CLIENT_ORIGIN` to your deployed frontend URL in production.

## API

- `GET /api/health` — service and database status.
- `POST /api/contact` — validates and stores a contact message.
- `POST /api/chat` — sends a bounded conversation to an OpenAI-compatible API and stores the exchange in MongoDB. The provider key remains server-side.

Helmet headers, origin-restricted CORS, JSON size limits, request rate limiting, input validation, and bounded chat history are enabled.
