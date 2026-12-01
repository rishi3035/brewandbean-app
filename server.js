// Brew & Bean Coffee Co. — DEMO TARGET for a Hack My Website scan.
// Fictional business. Intentionally weak security configuration. No real data.
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cookieParser());

// WEAKNESS: no security headers (no CSP, X-Frame-Options, HSTS, nosniff, Referrer-Policy)
// WEAKNESS: X-Powered-By: Express left on (default)

// WEAKNESS: wildcard CORS with credentials-style headers on every route
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  next();
});

// WEAKNESS: session cookie without Secure / HttpOnly / SameSite
app.use((req, res, next) => {
  if (!req.cookies.bb_session) {
    res.cookie("bb_session", "demo-" + Math.random().toString(36).slice(2), { path: "/" });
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

// WEAKNESS: order list with customer phone numbers, no authentication
app.get("/api/orders", (req, res) => res.json(ORDERS));

// WEAKNESS: verbose error with stack trace leaked to the client
app.get("/api/search", (req, res) => {
  try {
    const q = req.query.q;
    if (q === undefined) throw new Error("Missing query parameter 'q' in searchHandler()");
    res.json(MENU.filter((m) => m.name.toLowerCase().includes(String(q).toLowerCase())));
  } catch (err) {
    res.status(500).send("<pre>" + err.stack + "</pre>");
  }
});

// WEAKNESS: internal API description publicly exposed
app.get("/api/swagger.json", (req, res) =>
  res.json({
    swagger: "2.0",
    info: { title: "Brew & Bean Internal API (DEMO)", version: "0.9.1" },
    paths: {
      "/api/orders": { get: { summary: "List all customer orders (no auth)" } },
      "/api/admin/export": { post: { summary: "Export full DB dump" } },
    },
  })
);

// WEAKNESS: environment file and git config served publicly (fake demo values)
app.get("/.env", (req, res) =>
  res.type("text/plain").send(
    "# DEMO TARGET - fake values\nNODE_ENV=production\nDB_URL=postgres://demo:demo_password_not_real@db.brewandbean.example:5432/shop\nJWT_SECRET=changeme\n"
  )
);
app.get("/.git/config", (req, res) =>
  res.type("text/plain").send('[core]\n\trepositoryformatversion = 0\n[remote "origin"]\n\turl = https://github.com/rishi3035/brewandbean-app.git\n')
);

app.use(express.static(path.join(__dirname, "public")));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Brew & Bean demo listening on " + port));
