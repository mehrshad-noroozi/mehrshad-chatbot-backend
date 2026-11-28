# Mehrshad Chatbot Backend

Node.js and Express API for Mehrshad Chatbot.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optionally create a `.env` file:

   ```env
   PORT=3000
   FRONTEND_ORIGIN=https://mehrshad-noroozi.github.io
   ```

3. Start the server:

   ```bash
   npm start
   ```

## Endpoints

- `GET /` — basic service status
- `GET /api/health` — health check

## Current scope

This is the initial backend scaffold. Database storage, authentication, knowledge-base management, and AI model integration have not been configured yet. Keep credentials and API keys in environment variables; never commit them to this repository.