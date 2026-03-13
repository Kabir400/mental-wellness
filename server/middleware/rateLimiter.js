const rateLimit = require("express-rate-limit");
const RedisStore = require("rate-limit-redis").default;
const { createClient } = require("redis");

// Redis client
const redisClient = createClient({
  url: process.env.REDIS_URL,
  socket: {
    family: 4,
    connectTimeout: 10000,
  },
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

// Connect
redisClient.connect().catch(console.error);

// Create the rate limiter middleware
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    success: false,
    message:
      "Too many requests from this IP, please try again after 15 minutes.",
  },

  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args),
  }),
});

module.exports = apiLimiter;
