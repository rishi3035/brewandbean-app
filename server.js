// Brew & Bean Coffee Co. — DEMO TARGET for a Hack My Website scan.
// Fictional business. Hardened after Hack My Website audit. No real data.
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cookieParser());

// FIX: security headers on every response (HMW finding #01, #05 + low-severity headers)
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self' https://cdnjs.cloudflare.com 'unsafe-inline'; frame-ancestors 'none'; base-uri 'self'");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  next();
});

// FIX: CORS limited to our own origin (HMW finding: overly broad CORS)
const ALLOWED_ORIGIN = "https://brewandbean-app.onrender.com";
app.use((req, res, next) => {
  if (req.headers.origin === ALLOWED_ORIGIN) {
    res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
    res.setHeader("Vary", "Origin");
  }
  next();
});

// FIX: session cookie hardened with Secure, HttpOnly, SameSite
app.use((req, res, next) => {
  if (!req.cookies.bb_session) {
    res.cookie("bb_session", "demo-" + Math.random().toString(36).slice(2), { path: "/", secure: true, httpOnly: true, sameSite: "lax" });
  }
  next();
});

const MENU = [
  { id: 1, name: "Filter Kaapi", price: 180 },
  { id: 2, name: "Cold Brew", price: 240 },
  { id: 3, name: "Pour Over", price: 260 },
];
const ORDERS = [
  { id: 101, customer: "Demo Customer A", phone: "+91-90000-00001", total: 420 },
  { id: 102, customer: "Demo Customer B", phone: "+91-90000-00002", total: 260 },
];

app.get("/api/health", (req, res) => res.json({ status: "ok", version: "0.9.1-demo" }));
app.get("/api/menu", (req, res) => res.json(MENU));

// FIX: orders endpoint requires an API key (demo)
app.get("/api/orders", (req, res) => {
  if (req.get("x-api-key") !== process.env.ADMIN_API_KEY || !process.env.ADMIN_API_KEY) return res.status(401).json({ error: "Unauthorized" });
  res.json(ORDERS);
});

// FIX: generic error responses
app.get("/api/search", (req, res) => {
  try {
    const q = req.query.q;
    if (q === undefined) throw new Error("Missing query parameter 'q' in searchHandler()");
    res.json(MENU.filter((m) => m.name.toLowerCase().includes(String(q).toLowerCase())));
  } catch (err) {
    console.error(err); // FIX: log server-side, never leak stack traces
    res.status(400).json({ error: "Bad request" });
  }
});

// FIX: internal API description removed from production

// FIX: .env, .git and source maps are never served
app.get(/\.map$/, (req, res) => res.status(404).end());

app.use(express.static(path.join(__dirname, "public")));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Brew & Bean demo listening on " + port));
