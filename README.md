# Local LLM Chat Application

A rapid, local-first single-page application for interacting with OpenAI's API. Built with React, Express, and SQLite for single-user, developer-focused usage.

## Features

- **Simple Interface**: Type a prompt, get a response, view history
- **Local Persistence**: All chat history stored locally in SQLite
- **Secure**: OpenAI API key never exposed to frontend
- **Docker-First**: Complete development environment via docker-compose
- **Minimal Infrastructure**: No complex setup, just clone and run
- **Testable**: Both backend and frontend tests included

## Architecture

```
React SPA (Frontend) ←→ Express API (Backend) ←→ OpenAI API
                              ↓
                         SQLite Database
```

- **Frontend**: React SPA with Vite, inline styles, simple state management
- **Backend**: Express API with OpenAI client, SQLite persistence
- **Database**: SQLite with WAL mode for local storage
- **Deployment**: Docker Compose for orchestration

## Quick Start

### Prerequisites

- Docker and Docker Compose
- OpenAI API key

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd openai-assessment
```

2. Create `.env` file from example:
```bash
cp .env.example .env
```

3. Edit `.env` and add your OpenAI API key:
```bash
OPENAI_API_KEY=sk-your-key-here
ACCESS_TOKEN=your-secret-token  # Optional, for API protection
```

4. Start the application:
```bash
docker-compose up
```

5. Open your browser to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## API Endpoints

### POST /api/entries
Create a new chat entry.

**Request:**
```json
{
  "prompt": "What is the meaning of life?"
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "prompt": "What is the meaning of life?",
  "response": "The meaning of life is...",
  "model": "gpt-4o-mini",
  "tokens": 150,
  "createdAt": 1699999999999
}
```

**Errors:**
- `400`: Invalid prompt (empty, too long, or wrong type)
- `401`: Missing or invalid access token (if configured)
- `502`: OpenAI API error
- `500`: Server error

### GET /api/entries
Get all chat entries, newest first.

**Response (200):**
```json
[
  {
    "id": "uuid",
    "prompt": "...",
    "response": "...",
    "model": "gpt-4o-mini",
    "tokens": 150,
    "createdAt": 1699999999999
  }
]
```

### DELETE /api/entries/:id
Delete a specific entry.

**Response:**
- `204`: Successfully deleted
- `404`: Entry not found

### DELETE /api/entries
Delete all entries (clear history).

**Response (200):**
```json
{
  "message": "All entries deleted",
  "count": 5
}
```

### GET /api/health
Health check endpoint.

**Response (200):**
```json
{
  "status": "ok",
  "uptime": "123s",
  "database": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Development

### Running Tests

**Backend tests:**
```bash
cd backend
npm install
npm test
```

**Frontend tests:**
```bash
cd frontend
npm install
npm test
```

### Local Development (without Docker)

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Configuration

Environment variables (see `.env.example`):

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | Yes | - | Your OpenAI API key |
| `ACCESS_TOKEN` | No | - | Static token for API protection |
| `OPENAI_MODEL` | No | `gpt-4o-mini` | OpenAI model to use |
| `BACKEND_PORT` | No | `3001` | Backend server port |
| `FRONTEND_PORT` | No | `5173` | Frontend dev server port |

## Security Notes

- **Single-User Design**: This application is designed for local, single-user usage
- **API Key Protection**: OpenAI key is only stored on backend (never in frontend)
- **Optional Access Token**: Add `ACCESS_TOKEN` to `.env` for basic API protection
- **Local Storage**: All data stored in local SQLite database (`backend/data/chat.db`)
- **HTTPS**: Not configured by default (use reverse proxy if exposing externally)

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── database.js          # SQLite setup
│   │   ├── middleware/
│   │   │   ├── auth.js              # Authentication
│   │   │   ├── errorHandler.js      # Error handling
│   │   │   └── logger.js            # Request logging
│   │   ├── routes/
│   │   │   ├── entries.js           # Chat entries endpoints
│   │   │   └── health.js            # Health check
│   │   ├── services/
│   │   │   ├── entries.js           # Entries business logic
│   │   │   └── openai.js            # OpenAI integration
│   │   └── index.js                 # Express app
│   ├── tests/                       # Backend tests
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatEntry.jsx        # Single chat entry
│   │   │   ├── ChatHistory.jsx      # History list
│   │   │   ├── ChatInput.jsx        # Prompt input
│   │   │   └── ErrorMessage.jsx     # Error display
│   │   ├── services/
│   │   │   └── api.js               # API client
│   │   ├── App.jsx                  # Main component
│   │   └── main.jsx                 # Entry point
│   ├── tests/                       # Frontend tests
│   ├── Dockerfile
│   ├── vite.config.js
│   └── package.json
├── docker-compose.yml
├── .env.example
└── README.md
```

## Data Persistence

- **Database**: SQLite file stored at `backend/data/chat.db`
- **Persistence**: Mounted as Docker volume, survives container restarts
- **Schema**: Single `entries` table with full chat history
- **Backup**: Copy `backend/data/chat.db` to back up your data

## Troubleshooting

**Backend won't start:**
- Check that `OPENAI_API_KEY` is set in `.env`
- Ensure port 3001 is not in use
- Check logs: `docker-compose logs backend`

**Frontend can't connect:**
- Verify backend is running: http://localhost:3001/api/health
- Check CORS settings if running outside Docker
- Check logs: `docker-compose logs frontend`

**OpenAI API errors:**
- Verify your API key is valid
- Check your OpenAI account has credits
- Review rate limits: https://platform.openai.com/account/rate-limits

**Database locked errors:**
- SQLite uses WAL mode for better concurrency
- Restart services: `docker-compose restart`

## License

MIT 
