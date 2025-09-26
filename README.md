# Reddit Scraper API

A simple Node.js API that scrapes Reddit posts using the Reddit API.

## Features

- 🔍 Search Reddit posts by keyword
- 🔑 OAuth authentication with Reddit API
- 📊 Returns structured post data (title, content, author, score, etc.)
- 🚀 Built with Express.js and modern ES modules

## Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd Trial
   ```

2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Create a Reddit application:
   - Go to https://www.reddit.com/prefs/apps
   - Click "Create App" or "Create Another App"
   - Choose "script" as the app type
   - Note down your client ID and secret

4. Create a `.env` file in the backend directory:
   ```env
   REDDIT_CLIENT_ID=your_client_id_here
   REDDIT_CLIENT_SECRET=your_client_secret_here
   REDDIT_USER_AGENT=YourAppName/1.0 by YourUsername
   PORT=4000
   ```

5. Start the server:
   ```bash
   node index.js
   ```

## API Endpoints

### GET `/`
Health check endpoint
```bash
curl http://localhost:4000/
```

### GET `/reddit/:keyword`
Search Reddit posts by keyword
```bash
curl http://localhost:4000/reddit/javascript
curl http://localhost:4000/reddit/programming
```

## Response Format

```json
{
  "keyword": "javascript",
  "count": 10,
  "posts": [
    {
      "id": "1l9agmt",
      "title": "Post title",
      "content": "Post content...",
      "author": "username",
      "score": 1234,
      "subreddit": "programming",
      "created_utc": 1749693039
    }
  ]
}
```

## Project Structure

```
Trial/
├── backend/
│   ├── index.js          # Express server
│   ├── reddit.js         # Reddit API functions
│   ├── package.json      # Dependencies
│   └── .env             # Environment variables (create this)
├── frontend/            # (Future frontend implementation)
└── README.md           # This file
```

## Technologies Used

- Node.js
- Express.js
- Reddit API
- node-fetch
- dotenv

## License

MIT
