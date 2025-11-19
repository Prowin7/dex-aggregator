import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import http from "http";
import { initSocket } from './socketServer';
import tokensRoute from './routes/tokens';
import startScheduler from './startScheduler';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Create Express app
const app = express();

// Create ONE HTTP server
const server = http.createServer(app);

// Initialize Socket.IO and get io object
const io = initSocket(server);

// Pass io to scheduler so it can emit data
startScheduler(io);

// Middlewares
app.use(express.json());

// Routes
app.use("/api", tokensRoute);

// DO NOT use app.listen – must use server.listen
const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
