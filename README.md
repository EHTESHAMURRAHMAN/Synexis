# Synexis Labs website

React 19, Vite, Three.js (React Three Fiber) and Lenis.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Upload everything inside `dist` to your web server.

## Chat and contact form

There is no backend. The chat answers from `src/data/chatAnswers.js`. The chat and the contact form open WhatsApp with the message already written, and the visitor presses send. The WhatsApp number is in `src/config.js`.

## Where to edit

| What | File |
| --- | --- |
| Service names and details | `src/data/services.js` |
| What each client receives | `src/data/offers.js` |
| Live demos | `src/demos/` |
| Chat questions and answers | `src/data/chatAnswers.js` |
| Audiences, comparison and FAQ | `src/data/audiences.js` |
| Principles and process | `src/data/process.js` |
| Domain and navigation | `src/config.js` |
| Colors and type | `src/styles/base.css` |
| Light mode colors | `src/styles/light.css` |
| 3D service models | `src/scene/models.jsx` |
| 3D colors and materials | `src/scene/materials.js` |
| Moving chain background | `src/scene/ChainField.jsx` |
| 3D positions and lights | `src/scene/Scene.jsx` |
