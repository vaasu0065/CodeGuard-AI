import { reviewWorker } from "./review-processor";

console.log("===================================================================");
console.log("🛡️  CodeGuard AI — AWS Background Worker Service Initializing");
console.log("===================================================================");

reviewWorker.run();
console.log(`[Worker] Review queue processor started. Listening for BullMQ jobs...`);

const shutdown = async (signal: string) => {
  console.log(`[Worker] Received ${signal}. Gracefully shutting down worker...`);
  await reviewWorker.close();
  process.exit(0);
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
