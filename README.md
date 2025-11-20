# Dex Aggregator – Real-Time Solana Token Aggregator

This project collects and aggregates real-time Solana token data from DexScreener and CoinGecko, merges the datasets, caches the results using Redis, and exposes a REST API with filtering, sorting, pagination, and WebSocket-based live updates.

It is designed to be fast, scalable, and efficient for building real-time dashboards, token trackers, and analytics tools.

## Features

- Aggregates token data from DexScreener and CoinGecko
- Smart matching and merging of token records
- Real-time price updates over WebSockets
- Redis caching with 30-second TTL to reduce API calls
- Filtering by timeframes (1h, 6h, 24h)
- Sorting by price, market cap, and volume
- Cursor-based pagination for efficient data browsing
- Rate-limited /api/tokens endpoint
- Clean architecture with services, controllers, and schedulers

## Project Structure

```
src/
 ├── index.ts               # Main server entry point
 ├── socketServer.ts        # WebSocket setup
 ├── startScheduler.ts      # Cron scheduler for refreshing tokens
 ├── routes/
 │     └── tokens.ts        # API route
 ├── services/
 │     ├── dexService.ts    # DexScreener integration
 │     ├── coingeckoService.ts # CoinGecko integration
 │     └── matcher.ts       # Merges tokens from both sources
 ├── utils/
 │     └── rediConfig.ts    # Redis client setup
 └── aggregator.ts          # Aggregation logic
```

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Get all tokens
```
GET /api/tokens
```

### 2. Filter by timeframe
```
GET /api/tokens?timeframe=24h
```

**Available:** 1h, 6h, 24h

### 3. Sorting
```
GET /api/tokens?sort=price&order=desc
```

**Sort by:** price, marketCap, volume  
**Order:** asc, desc

### 4. Pagination
```
GET /api/tokens?cursor=0&limit=20
```

### 5. Combined usage
```
GET /api/tokens?timeframe=24h&sort=marketCap&order=desc&cursor=0&limit=50
```

## WebSocket Events

| Event name | Description |
|------------|-------------|
| tokens_updated | Broadcasts real-time token updates |

### Example (browser console)
```javascript
const socket = io("http://localhost:3000", { transports: ["websocket"] });
socket.on("tokens_updated", data => console.log(data));
```

## How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/Prowin7/dex-aggregator.git
```

### 2. Navigate into the project directory
```bash
cd dex-aggregator
```

### 3. Install dependencies
```bash
npm install
```

### 4. Create a .env file
```
PORT=3000
REDIS_URL=redis://localhost:6379
```

### 5. Start Redis
If installed on Windows:
```bash
redis-server
```

For macOS (with Homebrew):
```bash
redis-server
```

For Linux:
```bash
sudo systemctl start redis-server
```

### 6. Start the server
```bash
npx tsx src/index.ts
```

The server will start at:
```
http://localhost:3000
```

## Scheduler

The project uses a cron job that runs every 30 seconds to:

- Fetch new token data
- Merge and validate data
- Store the results in Redis
- Broadcast updates via WebSockets

## Tech Stack

- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe JavaScript
- **Express** - Web framework
- **Socket.IO** - Real-time WebSocket communication
- **Redis** - In-memory data cache
- **Node-cron** - Task scheduling
- **DexScreener API** - Token data source
- **CoinGecko API** - Token pricing data

## Future Improvements

- Add support for more DEXs (Raydium, Jupiter, Birdeye)
- Add historical data storage
- Add authentication and rate limits
- Deploy using Docker and Render

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any bugs or feature requests.
