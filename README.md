# Luca

Luca is a React + Vite web app that combines a 3D character experience with a simple AI chat interface.

## Project Overview

The app is organized into three routes:

- `/` Home page with the main 3D character view and a toggleable history panel.
- `/chat` Chat interface that sends user messages to OpenRouter and renders assistant replies.
- `/character` Character-focused page that displays the 3D model.

The 3D avatar is rendered with **React Three Fiber** and **drei**, loading `/public/models/Hello.glb` and playing model animations inside a `Canvas` scene.

## Tech Stack

- React 19
- Vite (Rolldown Vite)
- React Router DOM
- Three.js
- @react-three/fiber
- @react-three/drei
- ESLint

## Key Features

- Route-based multi-page flow (Home, Chat, Character)
- 3D character rendering with camera and model interpolation
- Simple chat UI with assistant/user message bubbles
- OpenRouter API integration (`openai/gpt-4o-mini`)
- Reusable UI components (`Header`, `Menu`, `HistoryPanel`, `Character`)
- Error boundary around 3D model rendering

## Folder Structure

```text
src/
  api/
    openrouter.js
  components/
    Header/
    Menu/
    Character/
    HistoryPanel/
    ErrorBoundary/
  Pages/
    Home.jsx
    Chat.jsx
    CharacterPage.jsx
  App.jsx
  main.jsx
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## API Configuration (Important)

`src/api/openrouter.js` currently contains a hardcoded API key. Move this to an environment variable before using the project in shared or production environments.

Suggested approach:

1. Add `VITE_OPENROUTER_API_KEY=your_key_here` to a local `.env` file.
2. Read it in code with `import.meta.env.VITE_OPENROUTER_API_KEY`.
3. Never commit real keys to source control.

## Current Status

This project has core UI and interaction scaffolding in place. History persistence, settings behavior, and richer chat/session management can be expanded from the existing component structure.
