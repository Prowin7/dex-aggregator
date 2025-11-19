import cron from 'node-cron';
import { aggregateTokens } from './aggregator';
import redis from './rediConfig';
import { Server } from "socket.io";

const CACHE_KEY = "aggregated_tokens";
const CACHE_TTL = 30; // seconds

export default function startScheduler(io: Server) {

    // Run every 30 seconds
    cron.schedule("*/30 * * * * *", async () => {
        console.log(" Running scheduler: refreshing tokens");

        try {
            const tokens = await aggregateTokens();

            // FIXED REDIS CACHE (uses setex correctly)
            await redis.setex(CACHE_KEY, CACHE_TTL, JSON.stringify(tokens));
            console.log(" Tokens cached in redis");

            // Emit update to all WebSocket clients
            io.emit("tokens_updated", tokens);
            console.log(" Real-time update sent");

        } catch (error: any) {
            console.error(" Error in scheduler:", error.message);
        }

        console.log("Scheduler finished at:", new Date().toLocaleTimeString());
    });
}
