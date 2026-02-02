import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-f8cd8d7f/health", (c) => {
  return c.json({ status: "ok" });
});

// Get data by key
app.get("/make-server-f8cd8d7f/data/:key", async (c) => {
  try {
    const key = c.req.param("key");
    const data = await kv.get(key);
    return c.json({ success: true, data });
  } catch (error) {
    console.error("Error getting data:", error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Set data by key
app.post("/make-server-f8cd8d7f/data/:key", async (c) => {
  try {
    const key = c.req.param("key");
    const body = await c.req.json();
    await kv.set(key, body.value);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error setting data:", error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Delete data by key
app.delete("/make-server-f8cd8d7f/data/:key", async (c) => {
  try {
    const key = c.req.param("key");
    await kv.del(key);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting data:", error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

Deno.serve(app.fetch);